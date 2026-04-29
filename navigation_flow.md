NAVIGATION_MAP: Cloud Storage for Students

§1 — Connectivity Graph

FACT: Every page contains Header/Footer. Logo always redirects to /home.

Entry Points:

Home -> Register | Login

Register -> Login | Terms

Login -> Profile

Authenticated Hub (Profile):

Profile -> Files

Profile -> Calendar

Profile -> Settings

SearchBar (Profile/Files/Calendar) -> Dynamic Result Filter

Support Logic:

Global Footer Link -> Support Page

Support Page -> Home

§2 — UI Requirements

Responsive: Mobile-first, Tailwind CSS grid system.

Validation:

Register: password === confirmPassword [CONF: 1.0]

Auth: Error display on 401 or 404.

REQUIRES: [architecture_specs.md]
NEXT_ACTION: Implement client-side routing (History API or Hash-based) based on this map.