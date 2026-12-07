---
layout: default
---

## So what does it take to make thousands of readers think a caption is funny?

<div class="columns" markdown="1">

Every week, the New Yorker publishes a cartoon without a caption. Readers submit captions, and other readers vote on which ones are funny. Over eight years, the contest has collected more than 2 million captions and almost 300 million votes.

</div>

<div class="figure">
  <iframe src="{{ '/assets/plots/captions_per_contest.html' | relative_url }}"></iframe>
  <p class="caption">Number of captions submitted to each contest (kept contests).</p>
</div>

## Part 1 – What makes a winning caption?

<div class="columns" markdown="1">

*(To write once Part 1 is done.)* We start from simple statistics such as length and wording, then look at point of view and the cartoon itself.

</div>

## Part 2 – How do worldwide events affect captions and submitted cartoons?

<div class="columns" markdown="1">

When the pandemic hit, readers started writing. In the 26 weeks after the WHO declared COVID-19 a pandemic, contests received 48% more captions than in the 26 weeks before, jumping from about 5,500 to about 9,500 per contest in May 2020 and staying high until mid-2021. It is the largest change we see in eight years, although with few comparison dates we cannot fully rule out chance. No other event, not the elections and not ChatGPT, changed how many people took part.

</div>

<div class="figure">
  <iframe style="height: 480px" src="{{ '/assets/plots/part2_participation.html' | relative_url }}"></iframe>
  <p class="caption">Captions submitted to each contest. Hover a dot to see the contest.</p>
</div>

<div class="columns" markdown="1">

What readers joke about follows the news, with a delay. COVID captions follow Google searches for the virus, but outlast them: people stopped searching long before they stopped joking about masks, Zoom and vaccines. AI captions follow searches for ChatGPT about three months behind. Political captions, on the other hand, follow the president rather than the vote: they peak at Trump's inauguration in January 2017, not on election day.

</div>

<div class="figure">
  <iframe style="height: 780px" src="{{ '/assets/plots/part2_trends.html' | relative_url }}"></iframe>
  <p class="caption">Share of captions about each subject and Google searches for it, both as a percentage of their busiest month.</p>
</div>

<div class="columns" markdown="1">

The calendar gets into the captions too. Christmas is mentioned 13 times more often in December than in other months, and readers make Christmas, New Year, Valentine's Day and Halloween jokes even on cartoons that have nothing to do with the holiday. Snow, on the other hand, only appears when the editors publish a winter cartoon. And the crowd is a little kinder in spring: raters give more "funny" votes in April than in any other month.

</div>

<div class="figure">
  <iframe style="height: 460px" src="{{ '/assets/plots/part2_seasons.html' | relative_url }}"></iframe>
  <p class="caption">How often captions mention each seasonal subject, compared with an average month. The p-value is computed without the cartoons about the subject.</p>
</div>

<div class="columns" markdown="1">

Some jokes split the room. A caption is divisive when it gets many "funny" and many "not funny" votes at once. Politics divides the crowd the most: captions about Trump, immigration, vaccines or "fake news" get more extreme votes than captions of similar score. Everyday situations, like getting lost or cutting in line, are the least divisive: readers agree on what is funny. And no topic goes stale: topical captions do worse while their topic is everywhere, when everyone makes the obvious joke, and recover afterwards.

</div>

<div class="figure">
  <iframe style="height: 680px" src="{{ '/assets/plots/part2_polarization.html' | relative_url }}"></iframe>
  <p class="caption">The most and least divisive topics found by BERTopic, with 95% intervals.</p>
</div>

## Part 3 – How funny are modern language models?

<div class="columns" markdown="1">

Can a machine tell what makes us laugh? We trained a model on the crowd's votes, then showed it two captions for a cartoon it had never seen. It picks the one the crowd preferred 62% of the time, and 75% of the time when the crowd's verdict was clear-cut. Far from perfect, but humor is hard: even the crowd rarely agrees.

We then asked four open AI models to write captions for 33 new cartoons. Their first attempts are about as funny as an average human caption. Given 90 seconds to write hundreds of captions and keep the best ones according to our model, they climb well above average. With an evolutionary search that keeps rewriting the best captions, the best model reaches, on average, the level of the top 5% of human captions, according to our model.

</div>

<div class="figure">
  <iframe style="height: 480px" src="{{ '/assets/plots/part3_search.html' | relative_url }}"></iframe>
  <p class="caption">Funniness of AI captions as judged by our model, compared with the human captions of the same cartoon (0 = average human caption).</p>
</div>

<div class="columns" markdown="1">

But is our model simply fooled? A search that optimizes a score can learn to please the judge rather than to be funny. To find out, we judged the captions ourselves, blind. *(Results of the human evaluation to come.)*

</div>

## Puzzles & Games – Guess the funniest caption

<div class="columns" markdown="1">

*(To build.)* Pick the caption you find funniest, and see how the crowd voted.

</div>