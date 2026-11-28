# Smart Daily Entry

Open **Smart Entry** from the top navigation after signing in.

1. Type a short update such as: `I walked 8,200 steps, drank 2.5L water, slept 7.5 hours and did 30 minutes yoga burning 160 calories.`
2. Select **Parse entry**.
3. Review or correct each card; use **Add** for details you want to enter manually.
4. Save. The request is authenticated with the existing JWT and writes to the existing Workout, Nutrition, Water, Sleep and Steps collections.

The dashboard reads the server's current-day summary, and the existing reports continue to read the same collections. Breakfast, Lunch and Dinner each update independently when saved again for the same date. Select **Extra** for snacks or additional food; each Extra save creates a separate entry. Manual tracker records remain separate. A 401 response now clears an expired token and returns the user to login instead of failing repeatedly.
