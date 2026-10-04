/** Format a byte count as a human readable string (e.g. 1536 -> "1.5 KB"). */
export const humanFileSize = (bytes: number, decimals = 1): string => {
	if (bytes <= 0) return "0 B";

	const units = ["B", "KB", "MB", "GB", "TB"];
	const unitIndex = Math.min(
		Math.floor(Math.log(bytes) / Math.log(1024)),
		units.length - 1
	);

	return `${Number.parseFloat(
		(bytes / 1024 ** unitIndex).toFixed(decimals)
	)} ${units[unitIndex]}`;
};
