import { createRequire } from 'node:module';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const require = createRequire(import.meta.url);
const Maria = require('../../server/utils/Maria');
const execute = vi.fn();

// The data classes read `global.mariadb` when they are loaded.
Maria.pool = { execute };
(globalThis as Record<string, unknown>).mariadb = new Maria({
  user: 'u', host: 'h', database: 'd', password: 'p',
});

const Articles = require('../../server/data/Articles');
const Punchlines = require('../../server/data/Punchlines');

beforeEach(() => {
  execute.mockReset().mockResolvedValue([[]]);
});

describe('Articles.delete', () => {
  it('sends the article id to the driver', async () => {
    const article = new Articles();
    article.id = 42;

    await article.delete();

    expect(execute).toHaveBeenCalledWith('delete from articles where id=?', [42]);
  });
});

describe('Punchlines.getLast', () => {
  it('sends the limit to the driver without a source', async () => {
    await Punchlines.getLast(null, 3);

    expect(execute).toHaveBeenCalledWith(expect.stringMatching(/LIMIT \?$/), [3]);
  });

  it('sends the source filters and the limit to the driver', async () => {
    const source = { createdBy: 7, createdAt: '2026-01-02 03:04:05' };

    await Punchlines.getLast(source, 3);

    expect(execute).toHaveBeenCalledWith(
      expect.stringMatching(/created_by=\? and created_at=\? .*LIMIT \?$/),
      [7, expect.any(String), 3],
    );
  });
});
