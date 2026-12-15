---
layout: default
---

<p class="rubric">The Talk of the Town</p>

## A Crowd at the Window {#intro}

<p class="deck">What eight years of crowd votes say about humor.</p>
<p class="byline">By Team completementfADA</p>

<p class="lede">It happened in the week before Christmas, 2019. A couple sat in their living room. She was knitting. He was on his laptop. Outside, a crowd of snowmen pressed against the window. The cartoon had no caption. That week, readers sent 7,963 of them.</p>

<div class="cartoon">
  <img src="{{ '/assets/cartoons/691.jpg' | relative_url }}" alt="The cartoon of contest 691: a crowd of snowmen at the window of a living room">
  <p class="cartoon-credit">Contest 691 · © The New Yorker / Condé Nast</p>
</div>

<p class="lede">Then other readers voted on each caption: funny, somewhat funny, or not funny. Here are the five best captions, ranked by the crowd.</p>

<ol class="top-captions">
  <li>"See? Now they ALL want scarves."<span class="score">score 2.15</span></li>
  <li>"…because no one is paying any attention to our northern border."<span class="score">score 2.03</span></li>
  <li>"Why yes, I did accidentally back over our snowman. Why do you ask?"<span class="score">score 1.99</span></li>
  <li>"Invite them in if you want to get rid of them."<span class="score">score 1.96</span></li>
  <li>"I listed our freezer on Airbnb."<span class="score">score 1.95</span></li>
</ol>

<div class="columns" markdown="1">

Even the winner did not convince everyone: 900 readers voted "not funny". This is normal. In 6 contests out of 10, the most common vote for the winning caption is "not funny".

So who decides what is funny? The crowd votes. The editors of the magazine pick the finalists. And now, machines write captions too.

Over eight years, the contest has collected more than 2 million captions and almost 300 million votes. We follow the snowmen through three questions. Does the news change what we laugh at? What makes a caption win? And can a machine be funny?
{: .end}

</div>

<aside class="newsbreak">
  <p>“Test caption but not a funny caption”</p>
  <p class="newsbreak-source">Contest 877</p>
  <p class="newsbreak-comment">It beat 1,906 other captions.</p>
</aside>

<p class="rubric">A Reporter at Large</p>

## When the News Comes In {#part-2}

<p class="deck">The pandemic made readers write. Politics made them argue.</p>

<div class="columns" markdown="1">

The snowmen arrived in the week before Christmas. Readers noticed the season. Of the 7,963 captions, 1,305 mention snow or a snowman, and 207 mention Christmas or Santa. Three months later, the pandemic began. We looked at eight years of contests to see how the outside world gets in.

When the pandemic hit, readers started writing. In the 26 weeks after the WHO declared COVID-19 a pandemic, contests received 48% more captions than in the 26 weeks before, and the median went from about 5,200 to about 8,400 captions per contest. It is the largest change we see in eight years, although with few comparison dates we cannot fully rule out chance. No other event, not the elections and not ChatGPT, changed how many people took part.

</div>

<div class="figure">
  <iframe style="height: 480px" src="{{ '/assets/plots/part2_participation.html' | relative_url }}"></iframe>
  <p class="caption">Captions submitted to each contest. Hover a dot to see the contest.</p>
</div>

<div class="columns" markdown="1">

What readers joke about follows the news, with a delay. COVID captions follow Google searches for the virus, but outlast them. AI captions follow searches for ChatGPT about three months behind. Political captions, on the other hand, follow the president rather than the vote: they peak at Trump's inauguration in January 2017, not on election day.

</div>

<p class="pullquote">People stopped searching for the virus long before they stopped joking about masks, Zoom and vaccines.</p>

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

Some jokes split the room. A caption is divisive when it gets many "funny" and many "not funny" votes at once. Jokes about the contest itself divide the crowd the most. Politics comes next: captions about Trump, immigration, vaccines or "fake news" get more extreme votes than captions of similar score. Everyday situations, like getting lost or cutting in line, are the least divisive: readers agree on what is funny. Politics is also a gamble: political captions land more often in the top 5% of their contest, but also in the bottom 5%.

</div>

<div class="figure">
  <iframe style="height: 680px" src="{{ '/assets/plots/part2_polarization.html' | relative_url }}"></iframe>
  <p class="caption">The most and least divisive topics found by BERTopic, with 95% intervals.</p>
</div>

<div class="columns" markdown="1">

The news sets the mood of the contest. But inside one contest, everyone faces the same cartoon in the same week. So why does one caption beat all the others?
{: .end}

</div>

<aside class="newsbreak">
  <p>“My New Yorker caption is always the funniest, yet I never win!”</p>
  <p class="newsbreak-source">Contest 658</p>
  <p class="newsbreak-comment">It ranked 1,527th.</p>
</aside>

<p class="rubric">The Critics</p>

## Same Joke, Different Fate {#part-1}

<p class="deck">Simple rules can spot a weak caption. They cannot find the winner.</p>

<div class="columns" markdown="1">

Back to the snowmen. The winning caption was "See? Now they ALL want scarves." Other readers had the same idea. "I told you - make a scarf for one of them, they'd all want one." finished 27th. "I told you, if you made a scarf for one of them, they'd all want one." finished 77th. Same joke, other words, other ranks.

So what makes a caption win? Do typos cost points? Does length matter? We checked on 2.1 million captions. We only compared captions written for the same cartoon.

Captions with a typo or an unknown word score the lowest. Captions of 17 words or more come next. Then come captions with an exclamation mark. On average, captions of 4 to 11 words score the highest.

</div>

<div class="figure">
  <iframe scrolling="no" style="height: 540px" src="{{ '/assets/plots/part1_features.html' | relative_url }}"></iframe>
  <p class="caption">Difference in score for captions with each feature, with 95% intervals. Lengths are compared with captions of 4 to 7 words.</p>
</div>

<div class="columns" markdown="1">

Naming what is in the cartoon does not help either. These captions score lower than the others. Maybe readers do not need to be told what they already see.

But all the features in the figure explain only 1.5% of the differences between captions of the same contest. The other 98.5% is somewhere else.

</div>

{% comment %}
TODO Part 1, when the labels are ready: one paragraph on who speaks (section E.3) and one on the complexity of the cartoon (section E.4).
{% endcomment %}

<p class="pullquote">The editors also picked a scarf joke. The crowd had ranked it 86th.</p>

<div class="columns" markdown="1">

The crowd does not choose the winner alone. First, the editors of the magazine pick three finalists. For the snowmen, they did pick a scarf joke. But not the crowd's favourite. They chose "Great, now they all want a scarf." The crowd had ranked it 86th. Their two other picks were ranked 4th and 134th.

This is common. The crowd's favourite is a finalist in only 13% of the contests. But the editors do not pick bad captions. Half of their finalists are in the crowd's top 23, out of thousands of captions.

</div>

<div class="figure">
  <iframe scrolling="no" style="height: 406px" src="{{ '/assets/plots/part1_finalists.html' | relative_url }}"></iframe>
  <p class="caption">Crowd rank of 774 finalists from 269 contests. Rank 1 is the crowd's favourite. The groups do not have the same size.</p>
</div>

<div class="columns" markdown="1">

So the length and the punctuation do not tell us who wins. Even the editors and the crowd disagree. Can a machine see what our rules miss?
{: .end}

</div>

<p class="rubric">Profiles</p>

## The Machine That Wanted to Be Funny {#part-3}

<p class="deck">Four AI models try to win the contest.</p>

<div class="columns" markdown="1">

Can a machine tell what makes us laugh? We trained a model on the crowd's votes, then showed it two captions for a cartoon it had never seen. It picks the one the crowd preferred 62% of the time, and 75% of the time when the crowd's verdict was clear-cut. Far from perfect, but humor is hard: even the crowd rarely agrees.

</div>

<div id="duel" class="game" data-rounds="{{ '/assets/game/duels.json' | relative_url }}"
     data-cartoons="{{ '/assets/cartoons/' | relative_url }}">
  <p class="game-title">Can you beat our model?</p>
  <p class="game-progress"></p>
  <div class="game-cartoon">
    <img class="game-image" src="" alt="">
    <p class="game-contest"></p>
  </div>
  <p class="game-question">Both captions were written by readers. Which one did the crowd prefer?</p>
  <div class="game-choices">
    <button class="game-choice" type="button"></button>
    <button class="game-choice" type="button"></button>
  </div>
  <p class="game-feedback" aria-live="polite"></p>
  <button class="game-next" type="button" hidden>Next cartoon</button>
</div>
<script src="{{ '/assets/js/duel.js' | relative_url }}"></script>

<div class="columns" markdown="1">

We then asked four open AI models to write captions for 33 new cartoons. The snowmen were one of them. For this cartoon, the AI wrote "The remote was working, but the signal was freezing." and "We're not snowed in; we're the ones being snowed on." Both were among the captions that our model liked best.

Over the 33 cartoons, the first attempts of the AI are about as funny as an average human caption. Given 90 seconds to write hundreds of captions and keep the best ones according to our model, they climb well above average. With an evolutionary search that keeps rewriting the best captions, the best model reaches, on average, the level of the top 5% of human captions, according to our model.

</div>

<div class="figure">
  <iframe style="height: 480px" src="{{ '/assets/plots/part3_search.html' | relative_url }}"></iframe>
  <p class="caption">Funniness of AI captions as judged by our model, compared with the human captions of the same cartoon (0 = average human caption).</p>
</div>

<p class="rubric">Department of Corrections</p>

## Our Model Was Wrong {#corrections}

<p class="deck">We judged the captions ourselves.</p>

<div class="columns" markdown="1">

But was our model fooled? A search can learn to please the judge instead of being funny. So we became the judges.

Five of us compared captions in pairs, for the same 33 cartoons. We did not know who wrote them. In 251 pairs, a human caption faced an AI caption. We chose the human one 159 times. We chose the AI one 47 times. The other 45 were ties.

</div>

<p class="pullquote">Humans 159, machines 47.</p>

<div class="columns" markdown="1">

For the snowmen, one of us had to choose between "We're not snowed in; we're the ones being snowed on." and "Why yes, I did accidentally back over our snowman. Why do you ask?" The human caption won.

The best human captions were not the only ones to win. Captions from the middle of the crowd's ranking also beat the AI: 33 wins, 12 losses and 14 ties.

And the evolutionary search? Our model loved it. We did not. Against the AI's simple first attempts, it got 33 wins, 34 losses and 32 ties. The search pleased our model. It did not make us laugh more.

We are only five judges, and we know the project. Other people could choose differently.
{: .end}

</div>

<p class="rubric">Comment</p>

## So, who gets the last laugh? {#conclusion}

<p class="deck">For now, the humans.</p>

<div class="columns" markdown="1">

Back to the window. Thousands of readers looked at the same snowmen. The crowd chose a scarf joke. The editors chose a scarf joke too, but in other words. Our model liked the AI's captions. We preferred the humans.

Does the news change what we laugh at? Only a little. After the pandemic began, contests received 48% more captions. But most news comes and goes in a few months. And 98% of the captions mention none of the news subjects we followed.

What makes a caption win? We still do not know. Typos, long captions and exclamation marks go with lower scores. But these simple rules explain only 1.5% of the differences.

Can a machine be funny? Sometimes. But most of the time, we preferred the human.

So the last laugh goes to the readers. It is a small laugh, though. In 6 contests out of 10, the most common vote for the winning caption is still "not funny".
{: .end}

</div>

<p class="rubric">Puzzles &amp; Games Dept.</p>

## Human or machine? {#games}

<p class="deck">On the Internet, nobody knows you're a machine.</p>

<div id="game" class="game" data-rounds="{{ '/assets/game/rounds.json' | relative_url }}"
     data-cartoons="{{ '/assets/cartoons/' | relative_url }}">
  <p class="game-progress"></p>
  <div class="game-cartoon">
    <img class="game-image" src="" alt="">
    <p class="game-contest"></p>
  </div>
  <p class="game-question">One caption was written by a reader, the other by an AI. Which one is human?</p>
  <div class="game-choices">
    <button class="game-choice" type="button"></button>
    <button class="game-choice" type="button"></button>
  </div>
  <p class="game-feedback" aria-live="polite"></p>
  <button class="game-next" type="button" hidden>Next cartoon</button>
</div>
<script src="{{ '/assets/js/game.js' | relative_url }}"></script>

<aside class="newsbreak">
  <p>“Can you get me a hoagie?”</p>
  <p class="newsbreak-source">Sent to 49 contests</p>
  <p class="newsbreak-comment">Still no hoagie.</p>
</aside>

<p class="rights">The cartoons on this page come from the New Yorker Caption Contest dataset (<a href="https://arxiv.org/abs/2406.10522">Zhang et al., 2024</a>; <a href="https://arxiv.org/abs/2209.06293">Hessel et al., 2023</a>). They are © their artists and The New Yorker / Condé Nast, and are shown only for non-commercial teaching and research, as part of an EPFL course project. All rights remain with their owners.</p>

