# Visit reports

The site sends each page view to a script in your own Google account. The script stores it in a Google Sheet and sends one email a day at about 7:00 South African time, with every visit since the last one: when, how long, which pages, time on each page, where the visitor came from and the type of device.

## Set it up

1. Create a new Google Sheet, for example "Portfolio site visits".
2. Choose **Extensions, Apps Script**. Replace the sample code with all of [Code.gs](Code.gs), and save.
3. Pick `setup` in the function list and choose **Run**. Google asks for permission. It says the app isn't verified, because you wrote it yourself: choose **Advanced**, then **Go to (project name)**. You should get a first email straight away.
4. Choose **Deploy, New deployment**, type **Web app**. Set **Execute as: Me** and **Who has access: Anyone**, then **Deploy**.
5. Copy the web app address, which ends in `/exec`, into `src/data/visits.json`:

   ```json
   { "to": "https://script.google.com/macros/s/.../exec" }
   ```

Pushing that change turns measuring on, and adds a line about it to the footer.

## Leave yourself out

Open the site once with `?me=1` at the end of the address, in each browser you use. `?me=0` counts you again.

## See which link people used

Add `?from=` to a link you share, such as `https://taona89.github.io/SDET-SOLUTIONS-SITE/?from=linkedin`. LinkedIn's app often hides where a visitor came from, and this fills the gap.

## Good to know

- Only time with the page on screen counts.
- Not counted: automated browsers, visitors whose browser asks not to be tracked (Global Privacy Control), and many people with ad blockers.
- No cookies, names or IP addresses. A random visit id lives in the tab and is gone when it closes. Rows are deleted after a year.
- The address is public, so the script checks every field and stops at 3,000 rows a day.
- After changing Code.gs, use **Deploy, Manage deployments, Edit, New version**. The address stays the same.
