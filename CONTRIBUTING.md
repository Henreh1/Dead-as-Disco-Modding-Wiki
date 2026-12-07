# Contributing to the Dead as Disco Modding Wiki

Fancy helping out with the wiki? Lovely stuff THANK YOU!!! :D

A lot of what we know about modding Dead as Disco has come from people
messing about with things, breaking them, fixing them and occasionally
remembering to tell the rest of us how they did it.

The idea behind this wiki is to get as much of that information as possible
in one place and make it accessible to everyone.

Whether you're writing an entire guide, correcting something I've got
horribly wrong or fixing a spelling mistake, contributions are welcome.

## Before you start

If you're planning on writing a fairly substantial guide or making changes
to the website itself, please have a chat with us first or open an issue.

So I do not spend time doing the same thing as you. ;-;

For smaller changes, feel free to crack on and open a pull request.

## I just want to edit a guide

You don't need to install anything or have any programming experience to
contribute to the documentation.

The guides are written in Markdown and live in the `docs` directory.

You can edit them directly through GitHub.

1. Find the file you'd like to edit.
2. Click the pencil icon in the top right of the file.
3. Make your changes.
4. Use the preview tab to check how everything looks.
5. Click **Commit changes** and follow the prompts to open a pull request.

GitHub may ask you to create a fork of the repository. This is perfectly
normal.

If you're unfamiliar with Markdown, have a look at the
[Markdown Guide](https://www.markdownguide.org/basic-syntax/).

## I don't fancy writing the guide myself

That's absolutely fine.

If you've worked out how to do something and would like it documented,
feel free to open an issue with as much information as you can provide.

Screenshots, videos, examples and even a slightly incoherent explanation
of what you did are all useful.

We can work out the wording afterwards.

## Writing guides

Please bear in mind that the person reading your guide might be doing
this for the very first time.

A few things to keep in mind:

- Explain what the guide will help someone achieve.
- Mention any tools or prerequisites they'll need.
- Explain where files and folders can be found.
- Use headings to break up longer guides.
- Include screenshots where they would be helpful.
- Use code blocks for anything people might want to copy.
- Mention any known limitations or common issues.
- Link to existing guides where appropriate.
- Use English where possible.

You're more than welcome to have a bit of personality in your writing.
Just make sure people can still follow what you're telling them to do.

### Versions and compatibility

Dead as Disco is still receiving updates, and things that worked perfectly
well yesterday may decide to stop working tomorrow.

Where relevant, please mention which version of the game and any associated
tools you used when testing your guide.

If you're documenting something experimental or something you haven't
fully tested, please make that clear.

### Credits

If someone else worked out how to do something, please give them credit.

Where possible, link back to the original guide, tool or resource.

Please make sure you have permission to reproduce other people's work.

## Working on the wiki locally

The wiki is built using [VitePress](https://vitepress.dev/).

You'll need:

- Node.js (we're currently using Node.js 26)
- npm
- Git
- An editor of your choosing

If you have write access to the repository, you can clone it directly.
Otherwise, fork the repository first and clone your fork instead.

If you've forked the repository, replace `Henreh1` in the command below
with your own GitHub username. Otherwise, you'll end up cloning my copy
and wondering why GitHub won't let you push anything.

```sh
git clone https://github.com/Henreh1/Dead-as-Disco-Modding-Wiki.git
cd Dead-as-Disco-Modding-Wiki
npm ci
```

Start the development server.

```sh
npm run dev
```

Open the URL printed in your terminal.

The website will automatically update as you make changes, so you can
see what you've managed to break in real time.

## Project structure

```text
docs/
├── .vitepress/
│   └── config.ts
└── index.md
```

- `docs/` contains the documentation.
- `docs/index.md` is the homepage.
- `docs/.vitepress/` contains the website configuration.
- `docs/.vitepress/config.ts` controls things such as navigation and search.

We'll expand this section as the wiki grows.

## Useful commands

| Command                | Description                               |
| ---------------------- | ----------------------------------------- |
| `npm ci`               | Install the project dependencies.         |
| `npm run dev`          | Run the wiki locally.                     |
| `npm run build`        | Build the website.                        |
| `npm run preview`      | Preview the production build.             |
| `npm run format`       | Format the project files.                 |
| `npm run format:check` | Check formatting without modifying files. |
| `npm run check`        | Check formatting and build the website.   |

## Branches

Please create a separate branch for whatever you're working on.

A few examples:

```text
docs/character-modding
docs/arena-slot-loader
fix/broken-links
feature/custom-theme
setup/github-actions
```

Try to keep unrelated changes on separate branches where possible.

## Formatting

We use Prettier to keep formatting consistent throughout the repository.

If you're working locally, run the following before submitting your changes.

```sh
npm run format
npm run check
```

If you're editing documentation through GitHub and run into formatting
issues, give us a shout and we'll help you sort it out.

## Code comments

If you're working on the website itself, please comment anything that might
leave the next person wondering why on earth you've done it that way.

There's no need to comment every line of code.

A bit of personality in your comments is more than welcome.

## Commit messages

Please use short, descriptive commit messages.

For example:

```text
Add a guide to creating custom arenas
Update the character modding prerequisites
Fix broken links in the installation guide
Add search to the wiki
```

## Pull requests

All changes should go through a pull request.

When you open one, GitHub will provide a template. Please fill in the
relevant bits and remove anything that doesn't apply.

If you're fixing a spelling mistake, I really don't need to know what
version of Unreal Engine you're using.

If you've written a new guide, please mention whether you've tested
the instructions yourself and which versions of the game and associated
tools you used, where relevant.

If you've made visual changes to the website, a screenshot would be
appreciated.

## Reviews

Pull requests normally require at least one approval from another
contributor with write access before they can be merged into `main`.

If you push further changes after getting approval, GitHub will dismiss
the previous approval and someone will need to have another look.

Please make sure any review comments have been addressed and conversations
resolved before merging.

### Automated checks

Whenever you open or update a pull request, GitHub will automatically
check the formatting and attempt to build the wiki.

These checks need to pass before your changes can be merged.

Your branch also needs to be up to date with `main`. If somebody else
has merged something whilst you've been working on your changes,
GitHub may ask you to update your branch.

If something fails and you've no idea why, feel free to ask for help.

### Overriding reviews

As the repository owner, I can override the review requirement if
necessary.

I still have to go through a pull request and pass the automated checks,
so at least there's something stopping me from breaking the website.

## Publishing changes

Once a pull request is merged into `main`, GitHub Actions will
automatically build and publish the updated wiki.

There's no need to upload anything manually or commit the generated
website files.

It may take a few minutes for your changes to appear on the live site.

## Found something that's wrong?

Please open an issue.

If a guide is outdated, a link is broken or something simply doesn't
make sense, we'd like to know about it.

You don't have to provide a solution to report a problem.

## Finally

Thank you for taking the time to contribute.

The entire point of this wiki is to make modding Dead as Disco easier
for everyone, and every little bit helps. (Tesco Reference)
