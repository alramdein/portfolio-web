import personalData from '../data/personal.json'
import useFeed from '../hooks/useFeed'
import Reveal from './Reveal'
import { ArrowIcon, PenIcon, PlayIcon, YoutubeIcon } from './Icons'
import './Content.css'

const formatDate = iso =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function Content() {
  const { posts, videos } = useFeed()

  return (
    <section className="section content-section" id="writing">
      <div className="container">
        <Reveal className="section-head">
          <span className="section-eyebrow">Latest</span>
          <h2 className="section-title">Writing &amp; video</h2>
        </Reveal>

        <div className="content-cols">
          <Reveal className="content-col">
            <h3 className="col-head">
              <PenIcon /> Blog
            </h3>

            <div className="col-list">
              {posts.map(post => (
                <a className="post-row" key={post.url} href={post.url} target="_blank" rel="noopener noreferrer">
                  <span className="row-meta">
                    {formatDate(post.date)}
                    {post.readTime && <> · {post.readTime}</>}
                  </span>
                  <span className="row-title">{post.title}</span>
                  <span className="post-excerpt">{post.excerpt}</span>
                </a>
              ))}
            </div>

            <a href={personalData.social.blog} target="_blank" rel="noopener noreferrer" className="col-cta">
              All posts <ArrowIcon />
            </a>
          </Reveal>

          <Reveal className="content-col" delay={80}>
            <h3 className="col-head">
              <YoutubeIcon /> YouTube
            </h3>

            <div className="col-list">
              {videos.map(video => (
                <a className="video-row" key={video.id} href={video.url} target="_blank" rel="noopener noreferrer">
                  <span className="video-thumb">
                    <img src={video.thumbnail} alt="" loading="lazy" />
                    <span className="video-play" aria-hidden="true">
                      <PlayIcon />
                    </span>
                  </span>
                  <span className="video-info">
                    <span className="row-title">{video.title}</span>
                    <span className="row-meta">{formatDate(video.date)}</span>
                  </span>
                </a>
              ))}
            </div>

            <a href={personalData.social.youtube} target="_blank" rel="noopener noreferrer" className="col-cta">
              YouTube channel <ArrowIcon />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Content
