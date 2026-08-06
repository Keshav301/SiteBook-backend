Why Dual Repos?
I chose a dual repository approach to strictly separate concerns. In a real-world scenario, this allows the frontend and backend to be deployed, scaled, and versioned independently. It also ensures the commit histories remain highly focused on their respective domains. While a monorepo makes sharing TypeScript interfaces easier, I accepted the minor trade-off of duplicating the Visitor and User types across the two repositories to maintain strict architectural boundaries for this 8-hour timebox.

