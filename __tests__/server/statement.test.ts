import { createRequire } from 'node:module';
import { describe, expect, it, vi } from 'vitest';

const require = createRequire(import.meta.url);
const buildStatement = require('../../server/utils/statement');
const Maria = require('../../server/utils/Maria');

describe('buildStatement', () => {
  it.each([
    "it's",
    'back\\slash',
    "\\' or 1=1 -- ",
    'a:b?c',
    '"double"',
  ])('keeps %j out of the SQL text', (value) => {
    expect(buildStatement('select :value, ?', { value, 0: value })).toEqual({
      sql: 'select ?, ?',
      values: [value, value],
    });
  });

  it('binds digit-only strings as numbers', () => {
    const { values } = buildStatement('select :a, :b, :c, :d', {
      a: '0012', b: 7, c: '1.5', d: '-1',
    });
    expect(values).toEqual([12, 7, '1.5', '-1']);
  });

  it('binds numbers too large for plain notation as text', () => {
    const { values } = buildStatement('select :a', { a: '12345678901234567890' });
    expect(values).toEqual(['12345678901234567000']);
  });

  it('binds missing values as null', () => {
    expect(buildStatement('select :a, ?', { a: undefined, 0: null }).values).toEqual([null, null]);
  });

  it('leaves colons and question marks of quoted text untouched', () => {
    const template = `select '12:30?', "a:b", \`c?d\`, 'it\\'s :no' where id = :id`;
    expect(buildStatement(template, { id: 1 })).toEqual({
      sql: template.replace(':id', '?'),
      values: [1],
    });
  });

  it('repeats reused names, numbers positions and ignores extra params', () => {
    const params = { 0: 'x', 1: 'y', p: 'z', unused: 'u' };
    expect(buildStatement('?, :p, :p, ?', params)).toEqual({
      sql: '?, ?, ?, ?',
      values: ['x', 'z', 'z', 'y'],
    });
  });

  it('rejects missing arguments', () => {
    expect(() => buildStatement('select :id', {})).toThrow('arguments [ id ] is not given !');
    expect(() => buildStatement('select ?', {})).toThrow('variable bounds do not match');
  });
});

describe('Maria', () => {
  it('sends the SQL and the values separately to the driver', async () => {
    const execute = vi.fn().mockResolvedValue([[{ id: 1 }]]);
    Maria.pool = { execute };
    const db = new Maria({ user: 'u', host: 'h', database: 'd', password: 'p' });

    const request = await db.prepare('select * from t where s = :s').execute({ s: "\\'" });

    expect(execute).toHaveBeenCalledWith('select * from t where s = ?', ["\\'"]);
    expect(request.fetch()).toEqual({ id: 1 });
  });
});
