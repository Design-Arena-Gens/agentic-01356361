'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0)
  const [showVideo, setShowVideo] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const scenes = [
    {
      title: "GRAND THEFT AUTO VI",
      subtitle: "VICE CITY RETURNS",
      description: "Welcome back to Vice City. The 80s are back, and the stakes have never been higher."
    },
    {
      title: "A NEW ERA",
      subtitle: "NEXT GENERATION",
      description: "Experience unprecedented realism with cutting-edge graphics and revolutionary gameplay mechanics."
    },
    {
      title: "DUAL PROTAGONISTS",
      subtitle: "LUCIA & JASON",
      description: "Play as two characters with intertwining stories in the criminal underworld of Vice City."
    },
    {
      title: "VICE CITY",
      subtitle: "REIMAGINED",
      description: "Explore a massive open world inspired by Miami and the Florida Keys. Every street tells a story."
    }
  ]

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentScene((prev) => (prev + 1) % scenes.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isPlaying, scenes.length])

  const startVideo = () => {
    setShowVideo(true)
    setIsPlaying(true)
  }

  return (
    <main className={styles.main}>
      {!showVideo ? (
        <div className={styles.intro}>
          <div className={styles.logo}>
            <h1 className={styles.logoText}>GTA VI</h1>
            <p className={styles.logoSubtext}>VICE CITY</p>
          </div>
          <button className={styles.playButton} onClick={startVideo}>
            <span className={styles.playIcon}>▶</span>
            PLAY TRAILER
          </button>
        </div>
      ) : (
        <div className={styles.videoContainer}>
          <div className={styles.scene} key={currentScene}>
            <div className={styles.sceneContent}>
              <h1 className={styles.sceneTitle}>{scenes[currentScene].title}</h1>
              <h2 className={styles.sceneSubtitle}>{scenes[currentScene].subtitle}</h2>
              <p className={styles.sceneDescription}>{scenes[currentScene].description}</p>
            </div>

            <div className={styles.sceneBackground}>
              {currentScene === 0 && (
                <div className={styles.cityscape}>
                  <div className={styles.building} style={{left: '10%', height: '300px', animationDelay: '0s'}}></div>
                  <div className={styles.building} style={{left: '25%', height: '400px', animationDelay: '0.2s'}}></div>
                  <div className={styles.building} style={{left: '40%', height: '350px', animationDelay: '0.4s'}}></div>
                  <div className={styles.building} style={{left: '55%', height: '450px', animationDelay: '0.6s'}}></div>
                  <div className={styles.building} style={{left: '70%', height: '320px', animationDelay: '0.8s'}}></div>
                  <div className={styles.building} style={{left: '85%', height: '380px', animationDelay: '1s'}}></div>
                </div>
              )}

              {currentScene === 1 && (
                <div className={styles.techGrid}>
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className={styles.gridLine} style={{animationDelay: `${i * 0.1}s`}}></div>
                  ))}
                </div>
              )}

              {currentScene === 2 && (
                <div className={styles.characters}>
                  <div className={styles.character} style={{left: '30%'}}>
                    <div className={styles.characterSilhouette}></div>
                    <p className={styles.characterName}>LUCIA</p>
                  </div>
                  <div className={styles.character} style={{left: '60%'}}>
                    <div className={styles.characterSilhouette}></div>
                    <p className={styles.characterName}>JASON</p>
                  </div>
                </div>
              )}

              {currentScene === 3 && (
                <div className={styles.map}>
                  <div className={styles.mapGrid}></div>
                  <div className={styles.mapMarker} style={{top: '30%', left: '40%'}}></div>
                  <div className={styles.mapMarker} style={{top: '50%', left: '60%'}}></div>
                  <div className={styles.mapMarker} style={{top: '70%', left: '45%'}}></div>
                </div>
              )}
            </div>
          </div>

          <div className={styles.controls}>
            <div className={styles.sceneIndicators}>
              {scenes.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.indicator} ${index === currentScene ? styles.active : ''}`}
                  onClick={() => setCurrentScene(index)}
                />
              ))}
            </div>

            <button
              className={styles.controlButton}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
          </div>

          <div className={styles.footer}>
            <p className={styles.releaseDate}>COMING 2025</p>
            <p className={styles.platforms}>PS5 | XBOX SERIES X|S | PC</p>
          </div>
        </div>
      )}
    </main>
  )
}
