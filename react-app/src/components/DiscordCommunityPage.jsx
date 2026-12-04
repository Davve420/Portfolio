import { siteContent } from '../data/siteContent'
import './DiscordCommunityPage.css'

const discordInvite = 'https://discord.com/invite/bEQnaJzb'

function DiscordCommunityPage() {
  const creatorSocials = siteContent.socials.filter(
    (social) => social.label === 'Instagram' || social.label === 'TikTok',
  )

  return (
    <article className="discord-room">
      <section className="discord-hero" aria-labelledby="discord-title">
        <h1 id="discord-title">
          A place to play,
          <br />
          think, <em>feel.</em>
        </h1>
        <p className="discord-hero__description">
          An open-minded community for gamers, artists, and curious people to
          play, share ideas, and explore life together.
        </p>
        <a
          className="discord-apply"
          href={discordInvite}
          target="_blank"
          rel="noreferrer"
        >
          APPLY TO JOIN ON DISCORD <span aria-hidden="true">↗</span>
        </a>
        <p className="discord-hero__note">
          Membership is reviewed by a server admin. If approved, choose your
          interests to unlock channels.
        </p>
        <blockquote>“Experience is all there is to reality.”</blockquote>
      </section>

      <section className="discord-waiting" aria-labelledby="discord-waiting-title">
        <div className="discord-waiting__copy">
          <p className="discord-eyebrow">WHILE YOU WAIT</p>
          <h2 id="discord-waiting-title">Take a look inside.</h2>
          <p>
            Explore the community, or find my streams on TikTok while your
            application is being reviewed.
          </p>
          <nav className="discord-socials" aria-label="More from Davi">
            {creatorSocials.map((social) => (
              <a
                href={social.href}
                key={social.label}
                target="_blank"
                rel="noreferrer"
              >
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
          <div className="discord-world-link">
            <p className="discord-eyebrow">MORE TO EXPLORE</p>
            <p>The Tribe is one corner of my digital world.</p>
            <a href="#home">
              RETURN TO THE PORTAL MAP <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="discord-widget-panel">
          <div className="discord-widget-panel__heading">
            <span>THE TRIBE, RIGHT NOW</span>
            <span>DISCORD</span>
          </div>
          <iframe
            className="discord-widget"
            src="https://discord.com/widget?id=1574384785227251812&theme=dark"
            title="Live Discord server widget for The tribe of DaviN3t"
            width="350"
            height="500"
            allowtransparency="true"
            frameBorder="0"
            loading="lazy"
            sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
          />
        </div>
      </section>
    </article>
  )
}

export default DiscordCommunityPage
