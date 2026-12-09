# Smart Travel & Money Transfer

Website source files for GitHub Pages.

## Project structure

- `index.html` — homepage
- `css/style.css` — styling and responsive layouts
- `js/script.js` — navigation, interactions and WhatsApp enquiry form
- `assets/` — company logo and Managing Director photograph

## Preview locally

Keep the folder structure unchanged and open `index.html` in a browser. For a more accurate local preview, use a local development server such as the VS Code Live Server extension.

## Publish with GitHub Pages

1. Extract this ZIP file on your computer.
2. Create or open a GitHub repository.
3. Open the repository and choose **Add file → Upload files**.
4. Open the extracted `smart-travel-github-ready` folder on your computer and upload its **contents**: `index.html`, `README.md`, and the `css`, `js`, and `assets` folders. Do not upload the ZIP itself.
5. Commit the uploaded files to the `main` branch.
6. In the repository, open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch `main` and folder `/ (root)`, then save.
9. Wait for GitHub Pages to publish. The website URL will appear in the Pages settings.

Important: `index.html` must be in the repository root, not inside another nested project folder. Keep the names and folder paths unchanged because the HTML loads `css/style.css` and `js/script.js` using relative paths.

## WhatsApp enquiries

The form prepares an enquiry message for WhatsApp number **+351 920 050 017**. The customer must press Send in WhatsApp to submit it.


## Exchange rate system (owner managed)

The website now includes a public exchange rate section and an owner dashboard at `/admin/`. Rates are entered manually by the owner. This is not a live Ria feed and must not be described as one. Confirm with Ria that your agency is permitted to publish the rates before making the section public.

### Supabase setup

1. Create a Supabase project.
2. In **Authentication → Providers**, enable Email sign-in. Disable public sign-ups after creating the owner account.
3. Create the owner user `ashishkc507@gmail.com` in Supabase Authentication → Users. Set its password directly in Supabase; never add it to this source package. If email confirmation is enabled, confirm the owner account before signing in.
4. Open **SQL Editor** and run `supabase/migrations/202612090001_create_exchange_rates.sql`.
5. The supplied project URL and publishable key are already entered in `js/supabase-config.js`. Do not replace the publishable key with a secret or service_role key.
6. Deploy the complete project folder to GitHub Pages. The admin page is at `https://YOUR-SITE/admin/`.
7. Sign in with the owner email. Add the confirmed rates, fee details and expiry.

### Important security notes

- The browser contains only the Supabase publishable key. Database Row Level Security restricts edits to `ashishkc507@gmail.com`.
- Do not share the owner password or any Supabase secret/service_role key.
- Public visitors can read only published, unexpired rates. The owner can read all rates and update or hide them.
- The owner account should be created manually in Supabase. This project does not provide public registration.
- The rate change log is retained for audit purposes.
- The customer display shows the rate as payout currency per €1. It does not calculate a binding transfer quote. Confirm final amount and fees with Smart Travel before processing.

### Before launch

Confirm the permitted destinations and rate display wording with Ria. Enter only rates and fees supplied through your authorised agent process. Rates can vary by amount, payment method, delivery method and channel.


## Portugal Immigration Hub (English, Nepali and Portuguese)

The public information centre is available at `/immigration.html`. It displays only published articles, supports English (`en`), Nepali (`ne`) and Portuguese (`pt`) content, category filters and search. Each article stores its official source name and URL plus a last verified date. Articles are entered manually by the authorised owner; this is not an automatic AIMA feed.

### Supabase setup for Immigration Hub

1. After the existing exchange-rate migration has succeeded, open **Supabase → SQL Editor → New query**.
2. Copy and run the complete file `supabase/migrations/202612090002_create_immigration_articles.sql`.
3. The migration creates `public.immigration_articles` and its Row Level Security policies. Public visitors can read published articles only. The configured owner email can manage all articles.
4. Redeploy the complete website folder to GitHub Pages.
5. Open `/admin/`, sign in with the existing owner account, then use **Portugal Immigration Hub · Articles** below the exchange rate tools.
6. Add the English title, summary and article body. Add Nepali and Portuguese translations, official source name and URL, and the date the source was last checked. Leave **Publish this article** unchecked to save a private draft.

Article content is plain text; use paragraph breaks for readability. The public page shows the translation selected by the visitor, falling back to English if a translation is missing. Verify immigration rules with AIMA or the relevant Portuguese government authority before publishing. Do not describe Smart Travel content as legal advice or guarantee an application outcome.


## Office address and map
The public homepage now includes the Smart Travel office address and an embedded Google Map in the Contact section, plus a directions link. The Portugal Immigration Hub footer also displays the office address.

Office address:
R. do Arco da Graça 35, 1150-049 Lisboa, Portugal

The map uses Google's address search embed and does not require a Google Maps API key.
