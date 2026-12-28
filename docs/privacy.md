# Privacy

There is no database, no login, no analytics and no server that receives answers. The questions,
the rules and the wording of the results all run in the person's own browser.

## Where the answers are

Answers live only in the memory of the open page. When the last question is answered,
[`lib/explain/results.ts`](../lib/explain/results.ts) works out the results on the device.
[`lib/resultsStore.ts`](../lib/resultsStore.ts) then holds those results in memory until the
results screen reads them, once.

Refreshing the results page, or opening it without having just answered the questions, shows a
screen that sends the person back to start again. It never shows a blank "you qualify for nothing"
page.

The browser remembers the light or dark theme choice. To let Back and Forward move between
questions, the page adds only the step number to browser history. Answers never go in a web
address or a history entry. There are no cookies.

## What the network sees

Haqdaar is a set of plain files. The browser downloads the pages, fonts, scripts and the
translation file for the chosen language. No request contains an answer or anything worked out from
one. `tests/questions.test.tsx` and `tests/resultsFor.test.ts` check that working out the results
makes no `fetch` call.

Like any website, the company hosting the files can see the visitor's IP address, the time, and
which files were asked for. That includes the language, because each language has its own address.
How long the host keeps this is up to the host, not this project.

The results screen links to government websites. Opening one is an ordinary visit to that site.
The footer links to the forms for reporting a mistake on GitHub. That address is always the same and
holds nothing about the person.
