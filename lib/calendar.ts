import { google } from "googleapis";

export async function createReminder(token: string, activity: any) {
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: token });

  const calendar = google.calendar({ version: "v3", auth: oauth2Client });

  await calendar.events.insert({
    calendarId: "primary",
    requestBody: {
      summary: activity.name,
      start: { dateTime: activity.time },
      end: { dateTime: activity.time },
    },
  });
}
