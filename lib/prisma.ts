generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}

model Habit {
  id        String   @id @default(uuid())
  name      String
  category  String
  frequency String
  weight    Int
  logs      HabitLog[]
}

model HabitLog {
  id        String   @id @default(uuid())
  habitId  String
  date     DateTime
  completed Boolean
  note     String?

  habit Habit @relation(fields: [habitId], references: [id])
}

model Finance {
  id       String   @id @default(uuid())
  type     String // income | expense
  category String
  amount   Float
  date     DateTime
}
