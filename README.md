# subshell for Reddit

**An independent Android client for Reddit**, for people who read and moderate a lot.
No ads, no analytics, no tracking.

**[Download Subshell 1.0.17](https://github.com/brealorg/subshell/releases/tag/v1.0.17)** ·
[Get started](https://brealorg.github.io/subshell/get-started/) ·
[Add to Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22io.github.brealorg.subshell%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fbrealorg%2Fsubshell%22%2C%22author%22%3A%22brealorg%22%2C%22name%22%3A%22subshell%22%2C%22additionalSettings%22%3A%22%7B%5C%22includePrereleases%5C%22%3Afalse%7D%22%7D) ·
[Website](https://brealorg.github.io/subshell/) ·
[FAQ](https://brealorg.github.io/subshell/faq/) ·
[r/subshell](https://www.reddit.com/r/subshell/)

<p align="center">
  <img src="site/assets/screenshots/home.webp"
       alt="subshell Home feed with a photo post from r/cotondetulear."
       width="200">
  <img src="site/assets/screenshots/post.webp"
       alt="An open post with its comments, sort and comment box."
       width="200">
  <img src="site/assets/screenshots/community.webp"
       alt="The r/space community page with its banner, description and sort menu."
       width="200">
  <img src="site/assets/screenshots/settings.webp"
       alt="Settings, searchable and grouped by area."
       width="200">
</p>

## What you get

- **Keeps your place** in feeds, also after the app was closed (optional)
- **Threads you can read:** replies load by themselves, find in thread, new comments highlighted
- **Moderator tools:** queue, removal reasons, mod log, Modmail
- **Filters, mutes and notifications:** hide what you do not want, hear about what you do
- **Offline, backup and export:** save your feed, back up to a folder you own, export your Reddit data
- **No ads, no analytics, no crash reporting.** Open source, GPL-3.0-or-later

**Your colours:** wallpaper colours, or one of nine colours in five styles, in light, dark or pure black.

<p align="center">
  <img src="site/assets/tour/theme-wallpaper.webp" alt="r/space in the phone's wallpaper colours." width="160">
  <img src="site/assets/tour/theme-light-orange.webp" alt="r/space in the light theme with orange." width="160">
  <img src="site/assets/tour/theme-black-green.webp" alt="r/space in pure black with green." width="160">
  <img src="site/assets/tour/theme-dark-purple-vibrant.webp" alt="r/space in the dark theme with purple in the Vibrant style." width="160">
</p>

**Account filter** (new in 1.0.12, off by default): keep new or low-karma accounts out of All and Popular, and fold their comments in threads outside your communities.

<p align="center">
  <img src="site/assets/screenshots/account-filter-settings.webp"
       alt="Content filters: Filter accounts in All and Popular, with minimum comment karma, minimum account age, maximum post karma, hidden profiles and comment sections."
       width="200">
  <img src="site/assets/screenshots/account-filter-feed.webp"
       alt="All, with a row at the top saying 2 posts hidden by your filters, and a Show button."
       width="200">
  <img src="site/assets/screenshots/account-filter-thread.webp"
       alt="A thread saying 4 folded by your account filter, with one comment folded: Hidden by your account filter, 7 hidden."
       width="200">
</p>

You need your own Reddit Client ID once (see below). Android 8.0 or newer.

**[Everything it does, and what it does not →](#everything-it-does)**

<!-- FEATURES_README_START -->
## Everything it does

Open a group to see every feature in it. **(off)** means it is off until you turn it on in Settings.

<details>
<summary><strong>Read</strong></summary>

- **Feeds:** Home, Popular, All, and custom feeds you create, edit and favourite. Four layouts: Large, Compact, List (thumbnail on either side), Grid. Custom feeds sort like a community: Hot, New, Rising, Top and Controversial.
- **Sorting:** Best, Hot, New, Rising, Top, Controversial, with a time range where Reddit offers one. Each community remembers its own sort. Home, Popular and All each keep their own sort.
- **Start feed and default sorts:** choose whether the app opens on Home, Popular or All, how those feeds are sorted, and how a community is sorted until you pick a sort there. Settings › Feeds & content › Feeds.
- **Your place is kept.** A feed stays where it was when you open a post and go back, per account, and when you switch to another feed and come back; only a tap on the Home tab takes Home to the top. Resume where you left off after the app was closed (off), either as you left it or by loading new posts and finding your place within four pages.
- **No "load more" buttons.** Pages and replies load as you scroll.
- **Unread markers** on posts you have not opened. Hide posts you have read, or forget what counts as read.
- **Pinned posts** as cards or a compact row. A row saying how many posts your filters hid, with a way to show them. A scroll indicator on feeds and threads.
- **Save for offline:** the top 50 posts of your feed with their comment threads and images. Not video.
- **Offline every night (off):** choose up to ten feeds (Home, Popular, All, your custom feeds and communities) and they are saved every night on Wi-Fi while the phone charges, with comments and images. Without a connection the feed shows what was saved and when. You decide how long posts are kept, from a day to a month, see the space used, and can remove it all at once. Settings › Media & links › Offline reading.
- **Save a community or custom feed for offline** from its sort menu, now or every night; Hide read posts is in the same menu, in communities and custom feeds too. Settings › Media & links › Offline reading has **Open saved copy** for each feed, to read what was saved on purpose. Save now without a connection says it is waiting for one.
- **Swipe actions** on posts and comments: upvote, downvote, save, hide or nothing, per direction. The action runs when you let go; pick a swipe distance and try it on a card in Settings › Navigation & gestures. Inbox rows swipe too: mark read (or unread again in the mod queue and Modmail), and dismiss an Activity row or archive a Modmail conversation. Comments on a profile and in Saved swipe like comments in a thread, and their menu has Share and Copy, and Moderate where you moderate. Hiding a post says so and offers Undo.
- **Flair:** tap a post's flair to search that flair in the community, newest first. Compact and List cards show the flair too.
- **Long web addresses are shown short** in posts, comments and on a link post's card (host and the start of the path), and a long press on a link gives Share, Copy, Open in browser and Copy original link. The post keeps the whole address.
- **Copy…** in a post's or comment's menu: copy the text, select part of it, copy the Reddit link, or pick one of the web links in it.
- **Random community,** placed where you choose (off), with Random NSFW beside it while NSFW posts show; both draw from all of Reddit, small communities too, skip your latest picks and communities with no posts in a month, and **Another one** draws again in its place.

</details>

<details>
<summary><strong>Threads</strong></summary>

- **Replies load by themselves,** with guide lines or parent connectors; thread colours by depth or in one colour (off).
- **Find in thread:** search the comments, step through matches, open collapsed branches, and limit it to the post author's comments with the OP chip. It says why a search stopped (the rate limit, its limit of pages, or the end), and Next after the last match reads on.
- **New comments** since your last visit are highlighted and counted in the header. A tap on the count steps to the next new one.
- **Jump** to the next or previous top-level comment (off).
- **Comment sort:** Best, Top, New, Controversial, Old. Reddit's suggested sort is used for you.
- **Live:** in the comment sort menu. Reads the thread every 15 seconds while it is on screen, replies included. New comments come in at the top; further down they wait behind "3 new comments" and nothing you read moves. It slows down before Reddit's rate limit and says for how long it stopped, with Turn on again.
- **Follow a post:** Follow in a post's menu tells you about new comments, with one notification per post and a line in Inbox › Activity. Up to ten posts are checked; one that is locked, archived, removed or quiet for a week stops by itself. Your followed posts are under You › Library › Following. Settings › Notifications › Notification types turns the notifications off. A post that stopped can be followed again from its menu.
- **Collapse** a comment by tapping it or its header. Collapse long post text (off).
- **Comments show** avatars, code blocks with a copy button, spoilers, and inline images and GIFs, which can load always, only on Wi-Fi or when you tap them (Settings › Media & links). Choice of three code fonts. A video uploaded in a comment or a text post shows its first frame and its length instead of an address; a tap plays it full screen, a long press shares or saves it.
- **Jump to a comment** from a link, a notification or a comment you just wrote.

</details>

<details>
<summary><strong>Find</strong></summary>

- **Search** posts, communities and people from one field: all of Reddit or just the current community. Sort and time range. Recent searches; recent searches, people and communities can be removed one by one, with Undo.
- **Paste a Reddit link** to open it in the app. Links to reddit.com and redd.it open in the app: posts, comments, communities, users, searches, wiki pages and custom feeds.
- **Saved searches:** up to 50 per account.
- **Language filter** for search and discovery: results in languages you did not pick are hidden, decided on the device (Android 10+, off).
- **Communities:** join, leave, favourite; About, rules, moderators and a read-only wiki (pages show when they were last edited; a page only in Reddit's new Wiki opens on reddit.com; config pages read as text); your own flair; quarantined communities you can opt in to.
- **Profiles** with posts and comments; block and unblock. Your own library: saved, upvoted, downvoted, hidden, drafts. A profile's Comments tab sorts like its Posts tab.
- **Saved, searched and in folders:** search everything you have saved, posts and comments, narrow it to a community, and put items in your own folders. Reddit doesn't see the folders. A post its moderators remove stays in your library with its title after Reddit's own list drops it; one its author deletes keeps only its title. Unsave can be undone. Long-press to select several items and add them to a folder, take them out of one or unsave them, with one Undo.
- **Follow, message and share from a profile:** one Follow button opens Follow, Message, Block and Share; Follow uses Reddit's own follow, and the people you follow are listed under You › Library › Following.

</details>

<details>
<summary><strong>Photos and video</strong></summary>

- **Galleries** and a **full-screen viewer** with zoom, share and save to Downloads. Swipe a picture, gallery or video up or down to close it: it follows your finger, the screen behind shows through, and it flies back to its place; Settings › Media & links chooses the direction, the animation and its speed. Captions as overlay, below or hidden. GIFs zoom like pictures, and the full-screen gallery viewer can download all. In full screen the title has the top to itself and Share and Download sit below with their names; a gallery can show all its pictures in a grid; and you choose how long the controls stay, or that they stay until you tap, in Settings › Media & links › Hide picture viewer controls. Saving or sharing a video shows how far it is and can be cancelled, and a failed save or share says why.
- **Lighter feed pictures:** cards and gallery tiles load the copy Reddit has scaled for your screen instead of the full-size original; the full-screen viewer, share and save still use the original, and Save for offline stores the feed copy.
- **Small pictures stay small:** tiles in the List, Compact and Grid layouts load the smallest copy Reddit offers that fills the tile, and are decoded to that size, so each picture uses less memory and usually less data.
- **Pictures kept on the phone:** pictures you have seen are kept in a cache of up to 512 MB, so reopening the app does not download them again; Settings › Media & links › Media cache shows the size and clears it with the video cache.
- **Reddit video:** one plays at a time in the feed. Quality limit per network (High on Wi-Fi and Medium on mobile data by default), subtitles, audio language. Videos start muted. Autoplay Always, Wi-Fi only or Never.
- **Playback speed** in every video, from the full-screen speed button or the playback options; no setting needed.
- **Optional video controls (all off):** double-tap to skip, hold for 2x, pinch to zoom, picture-in-picture, rotate for wide videos, technical details.
- **Landscape full screen:** swipe the left half for brightness and the right half for volume.
- **Sensitive media** is blurred by default; choose load on tap or hide. NSFW media only plays automatically if you turn that on.
- **RedGIFs** clips in NSFW posts play in the app.
- **Storage:** video cache of 256 MB to 2 GB (1 GB by default), clear caches from Settings.

</details>

<details>
<summary><strong>Write</strong></summary>

- **Post composer** for text, link and media (up to 20 images) with community picker, flair, title, formatting toolbar and preview. It checks the community's posting requirements before you send and shows them on the field they apply to; when Reddit refuses a post or comment, it says why in Reddit's own words.
- **Comment composer** with image and GIF where the community allows them. Reply, edit and delete your own comments; edit, manage (flair, NSFW, spoiler) and delete your own posts. A locked or archived thread says so instead of offering Reply.
- **Drafts** for posts and replies. **Crosspost.** **Mention suggestions:** typing `@` or `u/` suggests people from the thread first.
- **Private notes** on usernames: a colour label and a note, never sent to Reddit. Every note is listed under You › Library › Notes, to find, edit or remove.
- **Share into subshell** from other apps (off).

</details>

<details>
<summary><strong>Moderate</strong></summary>

- **Mod tools** per community: the queue, the mod log, user management (ban, mute, approve) and the moderator team with permissions. Moderators also get the Removed, Edited and Unmoderated lists, and a REMOVED mark on posts. Queue cards show why an item is there: report reasons, held by AutoModerator or Reddit's filters, who removed it and why, with a picture, flair and age. The banned, muted and approved lists load as you scroll, and your private note on a user shows on queue cards, and in those lists and the mod log too. An Inbox mod queue card's sheet can change a post's flair.
- **One Moderate menu** on every post and comment: approve, remove, spam, change flair, lock, distinguish, reports. Ban or mute the author from it (the editor opens filled in), and undo a removal from the notice.
- **Removal reasons** and an optional message to the author; a reason with a message turns the message on. Saved responses, also in Modmail replies and ban messages. Placeholders such as `{{author}}` and the post's title and link are filled in before you send, also in a ban started from a post's Moderate menu.
- **Modmail** with replies and internal notes. A cross-community queue in the Inbox. The Mod, Queue and Modmail tabs and the Inbox badge count before you open them; a queue item can be marked read on your phone, and the whole queue or all Modmail marked read at once.

</details>

<details>
<summary><strong>Stay informed</strong></summary>

- **Inbox:** replies, mentions, private messages, Reddit notices and, for moderators, Mod. Mark read, dismiss, select.
- **Notifications** per type: replies, mentions, mentions in posts, private messages, Reddit notices, Modmail. Messages arrive as conversations and can be answered from the notification. Replies, mentions and messages have Mark as read, and a watched community's notification has Turn off for r/name. When Android has turned notifications off, Settings says so and opens Android's page. Each type has its own category in Android's notification settings, so each can have its own sound, vibration and Do Not Disturb choice, and Notification types says when Android has turned one off; Settings › New posts says so too.
- **New-post notifications** for up to ten communities you watch, and optionally each new comment. Each one says what arrived and where ("New post in r/name") and shows the community's icon, except for NSFW posts and hidden content.
- **What watched communities brought** is listed in Inbox › Activity, one row per community and check ("5 new posts in r/name"), so nothing is lost when a notification is swiped away; it works with notifications turned off too, and what you read stays on the phone. While Inbox notifications are on, a post that names you as u/yourname shows there too (Reddit's own inbox lists mentions in comments only).
- **Direct Chat** and private messages: text, images and GIFs, reactions, typing indicator, delete your own.
- **Widgets** for the Inbox and for posts from Home or a community; the Posts widget leaves out what Home leaves out (content filters, hidden posts, read posts with Hide read). **Launcher shortcuts** for communities (off). The Posts widget says when it was updated and why it is empty. The Inbox widget says when it was updated and leaves out what you dismissed in Inbox. The widgets wear the colour, style, contrast, light/dark and Black you pick in Settings › Appearance. A wide Posts widget shows a small picture beside each post that has one, and a wide Inbox widget an icon for each kind of item; each widget has its own settings (pictures on or off, theme or neutral background), Android 12 and later.

</details>

<details>
<summary><strong>Control what you see</strong></summary>

- **Content filters:** words, communities, users, domains and flair, everywhere or in one community. Nothing changes on Reddit. **Filter…** in a post's menu adds its author, its link's domain or its flair, and a post shown through the filter row says which rule hid it. Filtered users can be folded in comment sections too (off).
- **Topic filter:** hide communities in Popular and All that say they are about a word you choose (in their title, description or name), with a preview of what it would hide. Communities you joined, and any you mark "Don't hide", stay. It suggests topics itself: when several communities you muted are about the same thing (anime, gacha games, VTubers, furry), it offers the words that belong together and names what else they would hide; nothing is hidden until you add them. A suggestion you turned down can be brought back. Settings › Feeds & content › Content filters › Topics.
- **Account filter** (off): in Popular and All, hide posts from accounts under a comment karma or account age you choose, over a post karma you choose, or with a hidden profile and little karma; decided before the page is shown, so nothing disappears while you read. It can also fold such comments in threads outside your communities, with a count in the thread and a tap to read one; replies to you stay open. Your communities, people you follow, moderators and admins are always shown. Settings › Feeds & content › Content filters.
- **Mute a community** for an hour, a day, a week, until a date or for good. Choose whether a direct visit shows posts or only About. All asks Reddit to leave the muted ones out, so it stays full of posts however many you mute.
- **Hide a joined community** from your list without leaving it. Optionally require device unlock before hidden communities show.
- **NSFW** posts and media are off until you turn them on.
- **Clean links:** known tracking parameters (utm_, fbclid, gclid and similar, and a few per-site ones) are removed from links you open, share or copy; other parameters stay. Settings › Media & links › Clean links.

</details>

<details>
<summary><strong>Look and feel</strong></summary>

- Light, dark or system theme, dynamic colour (Android 12+), pure black. UI size 85 to 110 % and text size 85 to 130 %. Vote buttons as thumbs or arrows, with vote colours.
- **Theme & colours:** wallpaper colours or one of nine basic colours, each in five styles (Tonal spot, Neutral, Vibrant, Expressive, Monochrome), with contrast at Standard, Medium or High or following Android. Subshell's own orange stays as it was. Settings › Appearance, at the top of the page. Each colour swatch shows the colour you get with the style and contrast in use, Expressive keeps the hue you pick, and each style says what it does to your colour. The December snow while a list refreshes has its own switch (Settings › Appearance › Snow while refreshing).
- Left- or right-handed controls and side menu. Top and bottom bars that hide on scroll. Navigation labels. Communities written as r/name, /r/name or name.
- Tablets and foldables: navigation rail, list and detail side by side (the split avoids a foldable's hinge), tabletop posture for video. Settings follows your one- or two-pane choice and keeps its page when you fold or rotate.
- Motion follows Android's Remove animations, TalkBack actions on feed cards, 48 dp touch targets. With TalkBack, Back returns to the post, comment or picture you opened, and the picture viewer keeps its buttons on screen.
- **Languages:** English, Norwegian (Bokmål) and Latin American Spanish, following your phone or Android's per-app language; Settings › Appearance › Language opens Android's page for it. A native speaker has corrected the Spanish's key terms; more corrections are welcome in issue #299.
- Searchable settings in eleven areas, with Notifications and Privacy & security as areas of their own.

</details>

<details>
<summary><strong>Your data and privacy</strong></summary>

- **No ads, no analytics, no crash reporting.** The app contains no Firebase or Google Play services.
- **Sign-in and Client ID are stored encrypted** on the device. Android's own cloud backup is switched off.
- **What is about you is stored encrypted** with a key in the Android Keystore: your inbox, your joined-community list, your saved, upvoted, downvoted and hidden lists, your reading counts, the communities you hide or mute, your private notes on users, your saved searches, your post drafts, your saved moderator responses, your search history and favourites, and the home and saved feeds you have loaded. Posts and comments from public feeds are not. This keeps the files unreadable to anything that copies them off the phone without the key; it does not protect against someone using your unlocked phone.
- **App lock** with biometrics or screen lock (off). Notifications can hide their content while it is on, and links, shares, shortcuts and notification taps from outside wait until you unlock.
- **Usage** (off), an area of its own in Settings: opens and time per community, kept on the device only. A bar for each day of the last 7 or 30 days or for each month of a year, the average and how this week compares with the one before. Tap a day or month to see only that. Communities are listed with their icon and share of your time, with suggestions to hide or leave those you never open. You choose how long the counts are kept: 30 days, 3 months, 1 year or until you delete them. The first setup shows an example and lets you turn it on.
- **Backup** your settings to a folder you choose. Hidden and muted communities, drafts, saved moderator responses, private notes, and your saved items and folders (titles and links only) are included only if you say so. A folder that already holds another phone's backup offers to review and restore it, and Google Drive, Nextcloud and Syncthing folders are named.
- **Phones that keep in step:** with a backup folder they share (for example through Google Drive, Nextcloud or Syncthing), Settings › Backup & restore › Keep these devices in step keeps hidden and muted communities, favourite communities and custom feeds, new-post notifications, private notes, saved searches and saved moderator responses the same on each phone (off).
- **Diagnostics** in Settings › Diagnostics: a local event history and a report you can share, without Reddit content or credentials. The report says which version each line comes from and, for a picture or video that fails, what failed and where. **Detailed logging** (off) adds web addresses, post IDs, community names and full error traces, sealed on the phone, for 24 hours or always on until you turn it off; it is shared only as its own file after a warning that shows what it holds. The Diagnostics screen is in the app's language; event names stay English, as in the report.
- **Export your Reddit data** (saved, votes, posts, comments, communities, messages and more) as JSON and CSV in one ZIP. An export under way can be stopped, and a finished one opens Downloads.
- **Several accounts,** switched from the bottom bar. Everything account-specific is kept per account.
- **Open source,** GPL-3.0-or-later.

</details>

<details>
<summary><strong>Install and update</strong></summary>

- Android 8.0 or newer. You need your own Reddit Client ID once ([how](https://brealorg.github.io/subshell/get-started/)).
- **Updates inside the app:** Settings › Updates. The APK is checked against a published SHA-256 before Android is asked to install it. On Android 12 and newer, the app installs its later updates without Android asking a second time, and says when an update has finished.
- **What's new** shows after an update. The full history is the [changelog](https://brealorg.github.io/subshell/changelog/).

</details>

<details>
<summary><strong>Not supported</strong></summary>

- Video download (saving an image, and exporting a video to Downloads/subshell, work).
- Alt text for images, viewing or writing.
- Voting in polls (results show; voting opens Reddit). Editing a wiki.
- Background audio.
- YouTube, Streamable and Imgur albums have no special handling; they open as links.
- Public posts and comments in the offline cache, image and video caches, cookies for Direct Chat, the app's display settings and the backups and exports you make yourself are not encrypted by the app. Your sign-in and Client ID are, and so is what is listed under Your data and privacy.

</details>
<!-- FEATURES_README_END -->

## Get started

1. **Install the APK.** Download the signed APK from [GitHub Releases](https://github.com/brealorg/subshell/releases/tag/v1.0.17).
   Each release has a `.sha256` checksum and a release record, so a damaged download shows up.
   The checksum sits next to the APK, so it only catches a damaged download. To check that the APK
   is really signed by subshell, compare its signing certificate with this SHA-256 fingerprint:

   `52:E9:62:E7:41:2E:25:DA:80:1E:0A:39:06:E0:BF:B4:39:90:0A:1A:A1:5B:A9:F9:3C:95:B4:99:55:BA:F5:84`

   On a computer: `apksigner verify --print-certs Subshell-<version>.apk` (Android SDK build-tools)
   prints it as `Signer #1 certificate SHA-256 digest`. On the phone, the AppVerifier app checks it.
2. **Get a Client ID.** Once, through RedReader's Reddit sign-in. The app shows you how;
   the [guide](https://brealorg.github.io/subshell/get-started/) has the same steps.
3. **Sign in** on Reddit's own page. Add more accounts any time.

Android 8.0 or newer. subshell checks for new versions itself. Update in
Settings › Updates downloads the release APK from GitHub, checks it against the
published SHA-256 and hands it to Android, which asks you before it installs.

<!-- RELEASETOOL02_WHATS_NEW_START -->
## What's new in 1.0.17

Full-screen pictures that follow your finger and fly back to their place, a switch for the snow, and refinements across the app

- Swipe a picture, GIF, gallery or video up or down to close it. It follows your finger, the screen behind shows through, and it flies back to its place.
- Choose which way a swipe closes full-screen media, how it opens and closes, and how fast (Settings › Media & links).
- The December snow while a list refreshes has its own switch: Settings › Appearance › Snow while refreshing. The hat and greeting stay.
- Compact and List cards show the post's flair. Comments on a profile and in Saved swipe like comments in a thread, with Share and Copy in their menu.

[All release notes](https://brealorg.github.io/subshell/changelog/)
<!-- RELEASETOOL02_WHATS_NEW_END -->

## Privacy

No advertising, analytics, crash reporting or tracking. subshell talks to Reddit
for you; your sign-in and Client ID stay encrypted on your device, and backups go
to a folder you choose. See the [privacy notice](https://brealorg.github.io/subshell/privacy/).

## Feedback

- [Report a bug](https://github.com/brealorg/subshell/issues/new?template=bug_report.yml)
- [Request a feature](https://github.com/brealorg/subshell/issues/new?template=feature_request.yml)
- [Report a vulnerability privately](https://github.com/brealorg/subshell/security/advisories/new)
- [Discuss subshell on r/subshell](https://www.reddit.com/r/subshell/)

When reporting a problem, include the subshell version, Android version, device
model when relevant, and clear reproduction steps. Remove usernames, message
contents, tokens, cookies and other private account information from screenshots
and logs.

## Repository scope

This repository is the public project, release, documentation,
issue-tracking, and website home for subshell.

The Android application source code is published separately in [brealorg/subshell-source-public](https://github.com/brealorg/subshell-source-public),
one snapshot per release, under the GNU General Public License v3.0 or later.
That repository is read-only; report bugs and ideas here.

Public APKs are published only after passing the project's release
qualification and signing gates.

subshell is written by one developer with help from AI coding tools; every change
is reviewed and tested on a real phone before it ships.

## Independence

subshell is independent software and is not affiliated with, endorsed by,
or sponsored by Reddit.
