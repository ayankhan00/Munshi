-- AlterTable
ALTER TABLE "User" ALTER COLUMN "hiddenPages" SET DEFAULT ARRAY['accounts', 'categories', 'recurring', 'budgets', 'tasks', 'reminders', 'notifications']::TEXT[];

-- Apply the new defaults to users who never customized navigation.
UPDATE "User"
SET "hiddenPages" = ARRAY['accounts', 'categories', 'recurring', 'budgets', 'tasks', 'reminders', 'notifications']::TEXT[]
WHERE "hiddenPages" = ARRAY[]::TEXT[];
