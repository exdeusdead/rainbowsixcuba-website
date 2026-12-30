export function scoreCountCopy(status, shown, total, copy) {
  if (status === "checking") return copy.apiChecking;
  if (status === "unavailable") return copy.apiUnavailable;
  return `${copy.showing} ${shown} ${copy.of} ${total} ${copy.players}`;
}

export function emptyScoreRowsCopy(status, copy) {
  if (status === "checking") return copy.apiCheckingCopy;
  if (status === "unavailable") return copy.apiUnavailableCopy;
  return copy.noData;
}
