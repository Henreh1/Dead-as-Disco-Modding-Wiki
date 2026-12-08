# Beginner's Guide

So you've decided to start modding Dead as Disco. Excellent choice :D

Whether you want to play as your favourite character, beat people up
in a totally amazing port of Tracen Academy (which definitely doesn't
break if you aren't using Lumen) or simply change a few things about
the game, this guide will help you get started.

You don't need any previous modding experience to follow along.

This guide assumes you're playing the Early Access version of Dead as
Disco on Steam.

::: warning Leaderboards
If the game detects that you're using mods, leaderboards will be disabled.

Bear this in mind if you're planning on chasing those high scores.
:::

## Where can I find mods?

You can find a wide variety of mods for Dead as Disco over on
[Nexus Mods](https://www.nexusmods.com/games/deadasdisco).

Before downloading a mod, it's worth having a read through its
description. Some mods require additional files or other mods to work,
and the author will usually mention these on the mod page.

It's also worth checking whether the mod has been updated recently.
Dead as Disco is still in Early Access, and game updates can occasionally
break existing mods.

## Installing mods

For the purposes of this guide, we'll be installing mods manually.

Don't worry if you've never done this before. For most mods, it's
simply a case of downloading a few files and putting them in the
right folder.

Before we do that, however, we need to find where you've installed
the game.

### Finding your game directory

Depending on where you've installed Steam and your games, your
installation directory might be different from mine.

Fortunately, Steam can take us straight there.

1. Open your Steam library.
2. Right-click **Dead as Disco**.
3. Hover over **Manage**.
4. Click **Browse local files**.

![Locating Dead as Disco's installation directory through Steam](./images/steam-browse-local-files.png)

This will open the game's installation directory in File Explorer.

You should see a folder called `Pagoda`, along with a few other files
and folders.

![The Dead as Disco installation directory](./images/game-directory.png)

Throughout the wiki, **game directory** means the `Dead as Disco`
folder that Steam just opened. It's the one containing `Pagoda.exe`.

::: tip Why Pagoda?
Pagoda is the project's internal name. You'll see it crop up quite
a bit whilst modding Dead as Disco.
:::

### Creating your mods folder

Now that we've found the game directory, we need somewhere to put
our mods.

Open the `Pagoda` folder, followed by `Content` and then `Paks`.

You should now be in the following directory:

```text
Dead as Disco/Pagoda/Content/Paks
```

You'll see a collection of files in here. These belong to the game,
so let's leave those alone.

Create a new folder called `~mods`.

Yes, the squiggly little thing at the beginning is intentional.
It's called a tilde, and I've probably spent more time looking for
it on my keyboard than I'd care to admit.

If you already have a `~mods` folder, you can skip this step.

![The Paks directory containing the newly created ~mods folder](./images/creating-mods-folder.png)

Your folder structure should now look something like this:

```text
Dead as Disco/
└── Pagoda/
    └── Content/
        └── Paks/
            └── ~mods/
```

This is where we'll be installing our first mod.

You might notice that I've also got a folder called `LogicMods`.

If you don't have one, don't worry. It's used by certain other mods
and we don't need it for this example.

::: info
Some mods have additional requirements and need to be installed
elsewhere. Always check the installation instructions provided
by the mod author.
:::

### Choosing your first mod

For this example, we'll be installing
[Haru Urara](https://www.nexusmods.com/deadasdisco/mods/1124)
from Umamusume.

Absolutely no particular reason why I've chosen this one.

This is what's known as a **Charlie Replacement Mod**, or **CRM** for short.

As the name suggests, these mods replace Charlie Disco with another
character. In this instance, we'll also be replacing his name and
dialogue portrait.

Once installed, Haru will appear in Charlie's place whenever you play
as him.

You don't need to select her separately in the character selection menu.

::: info Character Slot Mods
Fancy keeping Charlie around? Character Slot Mods let you add extra
characters to the selection menu.

Have a look at [Types of Mods](/mod-types/#character-mods) for the
difference between the two and what you'll need to install.
:::

::: warning
You should generally only have one Charlie replacement installed at a time.

If you've got multiple mods trying to replace the same files, you may
find that the game loads a different character from the one you were
expecting, or that parts of different mods end up appearing together.
:::

### Downloading the mod

Head over to the
[Haru Urara mod page](https://www.nexusmods.com/deadasdisco/mods/1124)
on Nexus Mods.

![Haru Urara on Nexus Mods](./images/haru-nexus-page.png)

Before downloading any mod, it's a good idea to read through the
description and check whether the author has included any specific
installation instructions or requirements.

Once you're happy, click on the **Files** tab.

Under **Main files**, find **Haru Urara** and click **Manual download**.

![Downloading Haru Urara from Nexus Mods](./images/haru-manual-download.png)

You may be prompted to sign in to your Nexus Mods account.

If you're using a free account, select the free download option and
wait for the download to begin.

Once the download has finished, navigate to wherever you've saved
the file. For most people, this will be their Downloads folder.

You may also notice an **Old files** section further down the page.

These are previous versions of the mod. Unless you've been specifically
told to download an older version, stick with the files listed under
**Main files**.

### Extracting the mod

Now that we've downloaded our mod, we need to extract it.

Mods are commonly distributed as archives, usually in the form of a
`.zip`, `.rar` or `.7z` file. This allows the mod author to bundle
everything together into a single download.

If you've downloaded a ZIP file, you can extract it using Windows'
built-in **Extract All** option.

Alternatively, you can use a program such as
[7-Zip](https://www.7-zip.org/) to extract archives.

For this example, right-click the downloaded archive and select
**Extract All**.

![Extracting the Haru Urara archive using Windows](./images/haru-extract-archive.png)

Leave the destination as it is and click **Extract**.

Once extracted, open the newly created folder.

In this instance, you'll find a folder called `Pagoda`, which should
look somewhat familiar.

Open the `Pagoda` folder, followed by `Content` and then `Paks`.

You should find the following three files:

- `HaruUrara_P.pak`
- `HaruUrara_P.ucas`
- `HaruUrara_P.utoc`

![The three extracted Haru Urara mod files](./images/haru-extracted-files.png)

::: tip Can't see the file extensions?
If all three files appear to have exactly the same name, Windows
is probably hiding their file extensions.

In Windows 11, open the **View** menu in File Explorer, select
**Show** and enable **File name extensions**.
:::

#### What are these files?

You'll come across these three file extensions fairly regularly
when modding Dead as Disco.

| Extension | Description                                                               |
| --------- | ------------------------------------------------------------------------- |
| `.pak`    | An Unreal Engine package archive.                                         |
| `.ucas`   | Contains packaged asset data, such as models and textures.                |
| `.utoc`   | Contains information that tells the game where to find the packaged data. |

For the purposes of installing mods, you don't need to worry too
much about how these files work.

If the mod author has supplied all three, keep them together and
leave their filenames alone.

And yes, the tiny `.pak` file is supposed to be that small.

#### Why is there another Pagoda folder?

You may have noticed that the folder structure inside the archive
looks very similar to the one in your game directory.

This is intentional.

Some mod authors package their mods using the game's existing
folder structure, allowing you to extract the contents directly
into your Dead as Disco installation directory.

Windows will merge the corresponding folders and place the files
in their respective locations.

For example, you might download a mod with the following structure:

```text
Pagoda/
└── Content/
    └── Paks/
        └── ~mods/
            ├── ExampleMod_P.pak
            ├── ExampleMod_P.ucas
            └── ExampleMod_P.utoc
```

In this case, copying the `Pagoda` folder into your game directory
would put the mod files straight into `~mods`.

Other mods may simply contain the three files, leaving you to
put them in the appropriate folder yourself.

Some mods may also contain files that need to go in several
different locations.

This is why it's worth reading the installation instructions.

::: warning
If you're installing a mod by copying its `Pagoda` folder, make
sure you're copying it into the folder containing `Pagoda.exe`.

If you end up with `Pagoda/Pagoda`, you've gone one folder too far.

If Windows asks you to replace existing files, check what you're
about to overwrite before continuing.
:::

### Installing the mod

You may have noticed that our Haru Urara archive doesn't include
a `~mods` folder.

If we extracted it directly into the game directory, the three
files would end up in `Pagoda/Content/Paks`.

Personally, I prefer to keep my mods separate from the game's
original files. It makes life considerably easier when I inevitably
break something and have to work out what I've done.

Make sure Dead as Disco is closed before continuing.

1. Select all three `HaruUrara_P` files from the extracted archive.
2. Copy them using **Ctrl + C**.
3. Navigate back to your game's `Pagoda/Content/Paks/~mods` folder.
4. Paste the files using **Ctrl + V**.

Your folder structure should now look something like this:

```text
Dead as Disco/
└── Pagoda/
    └── Content/
        └── Paks/
            └── ~mods/
                ├── HaruUrara_P.pak
                ├── HaruUrara_P.ucas
                └── HaruUrara_P.utoc
```

![Haru Urara installed in the ~mods folder](./images/haru-installed.png)

I've got a few other mods installed, as you can probably tell.
The three highlighted files are the only ones you need for Haru.

That's it! You've installed your first mod.

### Checking the mod works

Launch Dead as Disco as you normally would through Steam.

You may be greeted by a message similar to this one.

![The game explaining that leaderboards are disabled while mods are detected](./images/mod-detected-warning.png)

Don't panic. This is perfectly normal.

As mentioned earlier, Dead as Disco disables leaderboards when it
detects mods. The wording of the message may vary depending on what
you've installed.

Select **Okay** to continue.

Now, whilst the game has detected that we're using mods, we should
probably check whether the one we've just installed actually works.

Head into Infinite Disco and start a song as Charlie.

![Haru Urara replacing Charlie in Infinite Disco](./images/haru-in-game.png)

If you've got a small pink horse girl where Charlie used to be,
congratulations! It's working.

This particular mod also changes Charlie's name and portrait in
dialogue boxes, which you can see when playing through the story.

![Haru Urara's name and custom portrait in a dialogue box](./images/haru-dialogue-portrait.png)

_Haru's dialogue portrait was created by X19._

## Removing mods

As difficult as it may be to comprehend, there may come a time when
you'd quite like Charlie back.

Fortunately, removing our example mod is fairly straightforward.

Close the game and navigate back to the `Pagoda/Content/Paks/~mods`
folder we used earlier.

Find the three files we installed:

- `HaruUrara_P.pak`
- `HaruUrara_P.ucas`
- `HaruUrara_P.utoc`

You can either delete these files or move them somewhere outside
your game directory.

Personally, I'd recommend keeping a separate folder somewhere for
mods you aren't currently using. Should you change your mind, you
can simply copy them back.

Launch the game again. Assuming you haven't got another Charlie
replacement installed, Charlie should be back to his usual self.

::: warning
Only remove files that belong to the mod you're uninstalling.

If you've installed a mod with additional requirements or files in
other directories, check the author's uninstallation instructions.
:::

### Re-enabling leaderboards

If Haru was the only mod you had installed, removing those three
files and restarting the game should be enough.

If you're still getting the mod detection message, check whether
you have any other mods installed.

Remember that some mods install files outside of the `~mods` folder.

## Troubleshooting

Something gone horribly wrong? Here are a few things worth checking.

### My mod isn't working

- Have you extracted the downloaded archive?
- Have you placed the files in the correct directory?
- Have you copied all the required files?
- Does the mod have any additional requirements?
- Is the mod compatible with your version of the game?
- Have you accidentally created a `Pagoda` folder inside another `Pagoda` folder?
- Have you restarted the game since installing the mod?

### The wrong character is appearing

Check whether you've got another Charlie Replacement Mod installed.

If multiple mods replace the same character, the game may load
a different replacement from the one you were expecting.

Try removing the other character replacements and launching the
game again.

### My game crashes after installing a mod

Start by removing the mod you've just installed and launching the
game again.

If the issue persists, try temporarily removing your other mods.

If the game works without mods, reintroduce them one at a time.
This should help you narrow down which mod, or combination of mods,
is causing the issue.

### I'm still having issues

Have a look through the comments on the mod's Nexus Mods page.
There's a reasonable chance someone else has encountered the same
problem.

If you're asking for help, please include as much relevant information
as possible.

Things like which mods you've installed, where you've installed them,
what you've already tried and any error messages you've received
are all useful.

As much as I'd love to be able to diagnose a problem from
"it doesn't work", unfortunately I'm not quite there yet.

## What's next?

Well, you've successfully installed your first mod.

From here, I'd encourage you to have a look through the other mods
available and see what takes your fancy.

There's a fairly substantial collection of character mods, custom
arenas and other bits and bobs to play around with.

If you ever decide you'd like to have a go at making something
yourself, we'll be covering that elsewhere on the wiki.

## Credits

- M4jkus for the [original mod installation guide](https://docs.google.com/document/d/1PKV-flC5daN8sIGfNs0RViwSqPaa5fzPh4aTjQtNReU/edit).
- X19 for the Haru Urara dialogue portrait.

---

_Written by [Henreh](https://github.com/Henreh1)_
