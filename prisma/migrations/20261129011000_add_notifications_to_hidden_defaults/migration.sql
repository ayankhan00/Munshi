-- Keep the new notification default for users who had customized navigation earlier.
UPDATE "User"
SET "hiddenPages" = "hiddenPages" || ARRAY['notifications']::TEXT[]
WHERE NOT ('notifications' = ANY("hiddenPages"));
