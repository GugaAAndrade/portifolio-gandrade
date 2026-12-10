type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

export type GithubActivity = {
  total: number;
  days: Day[];
  longestStreak: number;
  activeDays: number;
  busiestWeekday: string;
};

const weekdays = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];

export async function getGithubActivity(
  user: string,
): Promise<GithubActivity | null> {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${user}?y=last`,
      { next: { revalidate: 60 * 60 * 6 } },
    );
    if (!response.ok) return null;
    const data = (await response.json()) as {
      total: { lastYear: number };
      contributions: Day[];
    };
    const days = data.contributions;
    if (!days?.length) return null;

    let longestStreak = 0;
    let streak = 0;
    const perWeekday = Array(7).fill(0) as number[];
    for (const day of days) {
      streak = day.count > 0 ? streak + 1 : 0;
      longestStreak = Math.max(longestStreak, streak);
      perWeekday[new Date(`${day.date}T12:00:00Z`).getUTCDay()] += day.count;
    }
    const busiest = perWeekday.indexOf(Math.max(...perWeekday));

    return {
      total: data.total.lastYear,
      days,
      longestStreak,
      activeDays: days.filter((day) => day.count > 0).length,
      busiestWeekday: weekdays[busiest],
    };
  } catch {
    return null;
  }
}
