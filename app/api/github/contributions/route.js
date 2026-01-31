import { NextResponse } from "next/server";

export const revalidate = 60 * 60; // 1 jam cache

function isoDateUTC(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d, 0, 0, 0));
  return dt.toISOString();
}

export async function GET(req) {
  const token = process.env.GITHUB_TOKEN;
  const username = process.env.GITHUB_USERNAME;

  if (!token || !username) {
    return NextResponse.json(
      { error: "Missing GITHUB_TOKEN or GITHUB_USERNAME in env" },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(req.url);
  const yearParam = searchParams.get("year");
  const year = yearParam ? Number(yearParam) : null;

  const useYearRange = Number.isFinite(year);

  const from = useYearRange ? isoDateUTC(year, 1, 1) : null;
  const to = useYearRange ? isoDateUTC(year, 12, 31) : null;

  const query = useYearRange
    ? `
      query($login:String!, $from:DateTime!, $to:DateTime!) {
        user(login:$login) {
          contributionsCollection(from:$from, to:$to) {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  color
                  weekday
                }
              }
            }
          }
        }
      }
    `
    : `
      query($login:String!) {
        user(login:$login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  color
                  weekday
                }
              }
            }
          }
        }
      }
    `;

  const variables = useYearRange
    ? { login: username, from, to }
    : { login: username };

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate },
  });

  const json = await res.json();

  if (!res.ok || (json.errors && json.errors.length)) {
    return NextResponse.json(
      {
        error: "GitHub GraphQL error",
        status: res.status,
        details: json.errors || json,
      },
      { status: 500 }
    );
  }

  const calendar =
    json?.data?.user?.contributionsCollection?.contributionCalendar || null;

  return NextResponse.json({
    username,
    calendar,
    // opsional: return year kalau mau dipakai
    year: useYearRange ? year : null,
    mode: useYearRange ? "year" : "default",
  });
}
