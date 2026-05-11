type VercelConfig = {
  buildCommand: string;
  framework: "nextjs";
  crons: Array<{ path: string; schedule: string }>;
};

export const config: VercelConfig = {
  buildCommand: "next build",
  framework: "nextjs",
  crons: [
    { path: "/api/cron/poll-reviews",      schedule: "0 * * * *"      }, // hourly
    { path: "/api/cron/publish-scheduled", schedule: "*/15 * * * *"   }, // every 15 min
    { path: "/api/cron/monthly-report",    schedule: "0 9 1 * *"      }, // 1st of month 9am
  ],
};
