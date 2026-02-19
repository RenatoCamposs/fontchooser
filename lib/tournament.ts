import type { Font } from "./fonts";

export interface Match {
    id: string;
    fontA: Font;
    fontB: Font;
    winner?: Font;
}

export interface Round {
    id: number;
    matches: Match[];
}

export interface Bracket {
    rounds: Round[];
    currentRoundIndex: number;
    currentMatchIndex: number;
    winner?: Font;
    totalFonts: number;
}

function shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

export function nextPowerOfTwo(n: number): number {
    let p = 1;
    while (p < n) p *= 2;
    return p;
}

export function buildBracket(fonts: Font[]): Bracket {
    const size = nextPowerOfTwo(Math.max(fonts.length, 4));
    // Pad with duplicates if needed
    const padded = [...fonts];
    while (padded.length < size) {
        padded.push(fonts[Math.floor(Math.random() * fonts.length)]);
    }
    const shuffled = shuffle(padded.slice(0, size));

    const matches: Match[] = [];
    for (let i = 0; i < shuffled.length; i += 2) {
        matches.push({
            id: `r0-m${i / 2}`,
            fontA: shuffled[i],
            fontB: shuffled[i + 1],
        });
    }

    return {
        rounds: [{ id: 0, matches }],
        currentRoundIndex: 0,
        currentMatchIndex: 0,
        totalFonts: size,
    };
}

export function advanceWinner(bracket: Bracket, winner: Font): Bracket {
    const b = JSON.parse(JSON.stringify(bracket)) as Bracket;
    const round = b.rounds[b.currentRoundIndex];
    const match = round.matches[b.currentMatchIndex];
    match.winner = winner;

    const isLastMatchInRound =
        b.currentMatchIndex === round.matches.length - 1;

    if (!isLastMatchInRound) {
        b.currentMatchIndex++;
        return b;
    }

    // Build next round
    const winners = round.matches.map((m) => m.winner!);

    if (winners.length === 1) {
        b.winner = winners[0];
        return b;
    }

    const nextMatches: Match[] = [];
    for (let i = 0; i < winners.length; i += 2) {
        if (i + 1 < winners.length) {
            nextMatches.push({
                id: `r${b.rounds.length}-m${i / 2}`,
                fontA: winners[i],
                fontB: winners[i + 1],
            });
        } else {
            // Odd winner gets a bye
            nextMatches.push({
                id: `r${b.rounds.length}-m${i / 2}`,
                fontA: winners[i],
                fontB: winners[i],
                winner: winners[i],
            });
        }
    }

    // Check if we have an overall winner
    if (nextMatches.length === 1 && winners.length <= 2) {
        if (winners.length === 1) {
            b.winner = winners[0];
            return b;
        }
    }

    if (nextMatches.every((m) => m.winner)) {
        // All byes — recurse
        const nextWinners = nextMatches.map((m) => m.winner!);
        if (nextWinners.length === 1) {
            b.winner = nextWinners[0];
            return b;
        }
    }

    b.rounds.push({ id: b.rounds.length, matches: nextMatches });
    b.currentRoundIndex = b.rounds.length - 1;
    b.currentMatchIndex = 0;

    return b;
}

export function getCurrentMatch(bracket: Bracket): Match | null {
    if (bracket.winner) return null;
    const round = bracket.rounds[bracket.currentRoundIndex];
    if (!round) return null;
    return round.matches[bracket.currentMatchIndex] ?? null;
}

export function getTotalMatches(bracket: Bracket): number {
    return bracket.rounds.reduce((acc, r) => acc + r.matches.length, 0);
}

export function getCompletedMatches(bracket: Bracket): number {
    let count = 0;
    for (let ri = 0; ri < bracket.currentRoundIndex; ri++) {
        count += bracket.rounds[ri].matches.length;
    }
    count += bracket.currentMatchIndex;
    return count;
}

export function getRoundName(bracket: Bracket, roundIndex: number): string {
    const total = bracket.rounds.length;
    const remaining = total - roundIndex;
    if (remaining === 1) return "Final";
    if (remaining === 2) return "Semi-Final";
    if (remaining === 3) return "Quarter-Final";
    return `Round ${roundIndex + 1}`;
}
