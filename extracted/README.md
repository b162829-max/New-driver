# Driver Accounts — Bilal Hussain

English-only Android driver accounts app with a Black & Gold dashboard.
Driver: Bilal Hussain — Driver ID HL5772.

## Entry and earnings rules
- Uber, Bolt and Yango each retain separate Credit, Cash, Card Collection and For Us values.
- Only Credit and For Us contribute to earnings for Uber, Bolt and Yango. Cash and Card Collection are tracked separately.
- Own Trip: Cash and Card Collection both contribute to Daily Earnings.
- Company Trip: the full Amount contributes to Daily Earnings.
- Salik Toll, Car Expenses and EV Charging are monthly expenses. Enter each month's total once on any date in that month; the monthly report subtracts their totals before calculating Salary at 30%.
- Uzair Collected is tracked and reported separately; it is not added to earnings or deducted as an expense.
- Daily Grand Total remains the sum of daily earnings.

## Data, reports and backup
- Switching between service entry screens keeps all unsaved service values in the current daily draft.
- Edit and Delete operate on the selected date.
- Daily and monthly WhatsApp text/PDF reports include non-zero detail fields and totals.
- Backup on Android opens the share sheet with `shazimk056@gmail.com` prefilled and attaches a JSON backup of records and local app storage. Choose Gmail and press Send.
- To restore, download the JSON attachment from the backup email, then use Restore in the app and select that file.
- Backups are local/email files; no automatic cloud sync is performed.

## Build APK on GitHub
1. Upload the extracted project files to the repository root (keep `.github`).
2. Open Actions and run **Build Driver Accounts APK**.
3. Download the `Driver-Accounts-APK` artifact.

The workflow uses Java 17, Android SDK 35, Android Gradle Plugin 8.7.3 and Gradle 8.9.
Default login: username `BILAL`, PIN `8484`. Change these credentials in the app after login.
