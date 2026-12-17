import { Link } from "react-router";
import type { Route } from "./+types/leagues";

const discordUrl = "https://discord.gg/d94t5dS";
const gatherlingUrl = "https://gatherling.com/";

export function meta({}: Route.MetaArgs) {
  const title = "Leagues – Prewar Magic";
  const description = "Prewar Discord Leagues: open-matchmaking online leagues with up to six matches a month, and a single-elimination playoff.";
  const url = "https://prewarmagic.com/leagues";
  const image = "https://prewarmagic.com/iconicCards_1200.png";

  return [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { tagName: "link", rel: "canonical", href: url },
  ];
}

export default function Leagues() {
  return (
    <section id="leagues" className="sectionPanel">
      <h2 className="sectionHeader">Prewar Discord Leagues</h2>
      <p className="sectionText">
        Discord Leagues are at the center of online Prewar competition. Each participant can play up to six matches per month,
        each against a different opponent, earning points for every match played and more for every win. At the end of each
        month, the top players meet in a single-elimination playoff. Champions of each month and season are posted.
      </p>
      <br></br>
      <p className="sectionText">
        Matchmaking is open: you find opponents by tagging the league in Discord. Whether you play all your matches in one
        evening or spread them across the whole month is up to you. If you don’t play all six, you lose nothing but the match
        points you don’t earn. You can even register late in the month; you’ll just have less time to play. The pace and
        pressure are what you make of them.
      </p>
      <br></br>
      <p className="sectionText">
        Even if you’re not “in it to win it,” simply being available for a few matches helps others get theirs in. In this way,
        every participant helps build the community we all want. This is very much a “the more, the merrier” event, and
        there’s no entry fee or downside. All you need is a Discord account, access to
        the <a href={discordUrl} target="_blank">Prewar Magic Discord server</a>, a <a href={gatherlingUrl} target="_blank">Gatherling</a> account,
        and access to whatever platform your league uses (MTGO, webcam, or another client).
      </p>
      <br></br>
      <p className="sectionText">
        So what are you waiting for? Sign up today!
      </p>

      <br></br>
      <h3 id="how-it-works" className="sectionText sectionSubheading">How it works</h3>
      <ol className="list-decimal sectionText sectionList space-y-2">
        <li>
          In the <a href={discordUrl} target="_blank">Prewar Magic Discord server</a>, use <strong>Channels &amp; Roles</strong> to
          assign yourself your league’s role. This makes sure you’re notified when someone is looking for an opponent.
        </li>
        <li>
          Register for the league on <a href={gatherlingUrl} target="_blank">Gatherling</a>. Registration opens on the first of
          the month, but you can register at any time.
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>You must register a <Link to="/rules">Prewar-legal</Link> deck and play it for the whole league.</li>
            <li>To change your registration, tell the tournament organizer (TO) before you play your first match.</li>
          </ul>
        </li>
        <li>
          Find an opponent by tagging your league’s role in Discord (e.g., <code>@mtgo-league LFG</code>), or by answering
          someone else’s tag. Outside the playoffs, you can play each opponent only once per month.
        </li>
        <li>
          Set up a best-of-three match on your league’s platform. The clock is generally 25 minutes per player. There are no
          draws; use sudden death rules if required.
        </li>
        <li>The winner reports the result on Gatherling, and the loser confirms it.</li>
        <li>Each win earns 3 match points. Each loss earns 1 match point.</li>
      </ol>

      <br></br>
      <h3 id="scoring" className="sectionText sectionSubheading">Scoring, cuts, and championships</h3>
      <ol className="list-decimal sectionText sectionList space-y-2">
        <li>
          At the end of the month, the top players advance to a single-elimination playoff. If 16 or fewer players completed a
          match, it’s a top-4 cut. If more, it’s a top-8 cut.
        </li>
        <li>Playoff pairings are set by seed.</li>
        <li>The TO publishes the playoff contenders’ deck lists in Discord, so playoff matches are played with open deck lists.</li>
        <li>Each playoff match must be played within one week of being paired.</li>
        <li>The higher seed chooses play or draw, irrespective of the platform’s die roll.</li>
        <li>Playoff results determine the monthly championship rankings.</li>
        <li>
          Playoff matches earn match points like any other match, and those points count toward the season championship.
        </li>
      </ol>

      <br></br>
      <h3 id="issues" className="sectionText sectionSubheading">Issues and edge cases</h3>
      <ol className="list-decimal sectionText sectionList space-y-2">
        <li>If you have questions or concerns about rules, misconduct, or other items, contact the TO by DM on Discord.</li>
        <li>
          If a player demonstrates a loop (MTR 4.4), it works as in a tournament: they perform it once, then state how many
          times they would repeat it. They do not need to perform any further iterations. If the loop will result in a player winning the game (either directly, or indirectly by another clearly demonstrable action), and their opponent has no
          way to stop it, the opponent ought to concede. An opponent who refuses, forcing the player to “click through” the
          loop in hopes of running them out of time, is considered to be stalling.
          <p className="listExample">
            <strong>Example A:</strong> A player activates Lion’s Eye Diamond to produce 3 white mana, uses 2 to activate
            Auriok Salvagers to return the Diamond to their hand, and then casts the Diamond. They have functionally demonstrated their
            loop, and can repeat it as many times as they wish, yielding 1 extra mana each time. They also have a Walking
            Ballista. They indicate they will use the arbitrarily large amount of mana from the loop to activate the first
            ability of the Ballista a very large number of times, and then the second ability targeting their opponent
            repeatedly until their life total is reduced to zero. The opponent ought to concede immediately if they cannot
            stop this.
          </p>
          <p className="listExample">
            <strong>Example B:</strong> As in Example A, a player uses Salvagers and Diamond to demonstrate a loop. Instead of
            a Ballista, they have a Monastery Mentor, which creates a Monk token with each iteration. The player indicates they
            would create a very large number of tokens and win in combat on their following turn. The opponent ought to concede
            at that turn’s combat damage step if they have no way to stop those tokens from dealing lethal damage. If they do
            (such as casting Supreme Verdict before then), play continues.
          </p>
        </li>
        <li>
          Scouting is prohibited during league rounds. If you have advance knowledge of your opponent’s deck, you must tell
          them before the match begins, and offer them the choice of declining the match or having you both reveal your deck
          lists to each other before playing. Not doing so is considered cheating.
        </li>
      </ol>
    </section>
  );
}
