export type ThemeCount = {name: string; count: number};

const LEVELS = 5;

function getLevel(count: number, min: number, max: number) {
    if (max === min) {
        return 3;
    }
    const ratio = (Math.sqrt(count) - Math.sqrt(min)) / (Math.sqrt(max) - Math.sqrt(min));
    return 1 + Math.round(ratio * (LEVELS - 1));
}

// Places the most used themes in the middle of the cloud.
function centerOut(themes: ThemeCount[]) {
    const ranked = [...themes].sort((a, b) => b.count - a.count);
    const cloud: ThemeCount[] = [];
    ranked.forEach((theme, index) => {
        if (index % 2 === 0) {
            cloud.push(theme);
            return;
        }
        cloud.unshift(theme);
    });
    return cloud;
}

type ThemeCloudProps = {
    themes: ThemeCount[];
    activeTheme: string;
    onSelect: (theme: string) => void;
    scale?: ThemeCount[];
};

export default function ThemeCloud({themes, activeTheme, onSelect, scale = themes}: ThemeCloudProps) {
    const counts = scale.map((theme) => theme.count);
    const min = Math.min(...counts);
    const max = Math.max(...counts);

    return (
        <ul className="theme-cloud">
            {centerOut(themes).map((theme) => (
                <li key={theme.name} className={`theme-word theme-word-${getLevel(theme.count, min, max)}`}>
                    <button
                        type="button"
                        className="theme-button"
                        title={`${theme.count} article(s)`}
                        aria-pressed={theme.name === activeTheme}
                        onClick={() => onSelect(theme.name === activeTheme ? "" : theme.name)}
                    >
                        #{theme.name}
                    </button>
                </li>
            ))}
        </ul>
    );
}
