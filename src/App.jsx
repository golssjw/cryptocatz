import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Twitter, MessageCircle, Users, ExternalLink, Copy, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import './App.css'

// Import assets
import cyberpunkCat1 from './assets/cyberpunk_cat_1.png'
import cyberpunkCat2 from './assets/cyberpunk_cat_2.png'
import digitalBackground from './assets/digital_background_1.png'
import grumpyCat from './assets/grumpy_cat.jpg'
import nyanCat from './assets/nyan_cat.png'

function App() {
  const [copied, setCopied] = useState(false)
  const [currentCat, setCurrentCat] = useState(0)
  
  const cats = [cyberpunkCat1, cyberpunkCat2]
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCat((prev) => (prev + 1) % cats.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const copyContractAddress = () => {
    navigator.clipboard.writeText('CATZ_CONTRACT_ADDRESS_HERE')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen cyberpunk-bg text-foreground">
      {/* Matrix Rain Background */}
      <div className="matrix-rain"></div>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div 
            className="text-2xl font-bold neon-text text-primary"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            CryptoCatz
          </motion.div>
          <div className="flex space-x-4">
            <Button variant="ghost" className="hover-glow">About</Button>
            <Button variant="ghost" className="hover-glow">Tokenomics</Button>
            <Button variant="ghost" className="hover-glow">NFTs</Button>
            <Button variant="ghost" className="hover-glow">Community</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="max-w-4xl mx-auto"
          >
            <motion.h1 
              variants={fadeInUp}
              className="text-6xl md:text-8xl font-bold mb-6 neon-text text-primary glitch-effect"
              data-text="CRYPTOCATZ"
            >
              CRYPTOCATZ
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-2xl md:text-3xl mb-4 text-accent font-semibold typewriter"
            >
              Paws on the Chain, Claws on the Gains
            </motion.p>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl mb-8 text-muted-foreground max-w-2xl mx-auto"
            >
              Unleash the Feline Uprising: The ultimate fusion of cyberpunk rebellion and meme cat chaos, 
              built on Solana's lightning-fast blockchain.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <Button 
                size="lg" 
                className="neon-button text-lg px-8 py-6 hover-glow"
              >
                Join the Litter
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="neon-border text-lg px-8 py-6 hover-glow"
              >
                Get CATZ
              </Button>
            </motion.div>

            {/* Animated Cat Display */}
            <motion.div 
              variants={fadeInUp}
              className="relative w-64 h-64 mx-auto floating-animation"
            >
              <img 
                src={cats[currentCat]} 
                alt="Cyberpunk Cat" 
                className="w-full h-full object-cover rounded-full neon-border pulse-glow"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text text-secondary">
              About CryptoCatz
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              In a digital realm saturated with fleeting trends, CryptoCatz emerges as a force to be reckoned with. 
              We are the purr-fect fusion of high-tech rebellion and internet irreverence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="cyberpunk-card h-full">
                <CardHeader>
                  <CardTitle className="text-primary neon-text">Cyberpunk Aesthetics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Inspired by Tron's neon-drenched visuals and futuristic grids, 
                    bringing high-tech immersion to the meme coin space.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="cyberpunk-card h-full">
                <CardHeader>
                  <CardTitle className="text-accent neon-text">Meme Cat Culture</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Embracing the viral charm of internet-famous cats like Grumpy Cat and Nyan Cat, 
                    engineered for maximum memetic impact.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="cyberpunk-card h-full">
                <CardHeader>
                  <CardTitle className="text-secondary neon-text">Hacker Ethos</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Channeling the rebellious spirit of Anonymous and The Matrix, 
                    bringing digital subversion to decentralized finance.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tokenomics Section */}
      <section className="py-16 px-4 circuit-pattern">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text text-primary">
              Tokenomics
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="cyberpunk-card">
                <CardHeader>
                  <CardTitle className="text-2xl text-accent neon-text">CATZ Token Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Ticker:</span>
                    <Badge variant="secondary" className="text-lg">CATZ</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Chain:</span>
                    <Badge variant="outline" className="text-lg neon-border">Solana</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total Supply:</span>
                    <span className="text-primary font-bold text-lg">1,000,000,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Launch:</span>
                    <Badge className="text-lg bg-accent">Fair Launch on Pump.fun</Badge>
                  </div>
                  
                  <div className="mt-6 p-4 bg-muted/20 rounded-lg neon-border">
                    <p className="text-sm text-muted-foreground mb-2">Contract Address:</p>
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-background/50 p-2 rounded flex-1 text-primary">
                        CATZ_CONTRACT_ADDRESS_HERE
                      </code>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={copyContractAddress}
                        className="hover-glow"
                      >
                        {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <img 
                src={digitalBackground} 
                alt="Digital Background" 
                className="w-full max-w-md mx-auto rounded-lg neon-border pulse-glow"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* NFTs Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text text-secondary">
              CryptoCatz NFTs
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Prepare for the ultimate digital collectibles: CryptoCatz NFTs featuring unique cats 
              in stunning cyberpunk gear – your access pass to the feline uprising.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="cyberpunk-card overflow-hidden">
                <div className="relative">
                  <img 
                    src={cyberpunkCat1} 
                    alt="Cyberpunk Cat with Trench Coat" 
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-primary neon-text">The Hacker Cat</CardTitle>
                  <CardDescription>
                    Sleek sunglasses, trench coat with neon accents, and cybernetic enhancements. 
                    The ultimate digital rebel.
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="cyberpunk-card overflow-hidden">
                <div className="relative">
                  <img 
                    src={cyberpunkCat2} 
                    alt="Cyberpunk Cat on Server" 
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-accent neon-text">The Glitch Artist</CardTitle>
                  <CardDescription>
                    Mischievous feline surrounded by holographic interfaces and binary code. 
                    Master of digital chaos.
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Button size="lg" className="neon-button hover-glow">
              View NFT Collection
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-16 px-4 circuit-pattern">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text text-primary">
              Join the Litter
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Connect with fellow litter members, share memes, and become part of the most 
              electrifying meme coin community on Solana.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="cyberpunk-card text-center">
                <CardHeader>
                  <Twitter className="w-12 h-12 mx-auto text-primary mb-4" />
                  <CardTitle className="text-primary neon-text">X (Twitter)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Follow us for viral cat memes and snarky commentary on DeFi.
                  </p>
                  <Button className="neon-button hover-glow w-full">
                    Follow <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="cyberpunk-card text-center">
                <CardHeader>
                  <MessageCircle className="w-12 h-12 mx-auto text-accent mb-4" />
                  <CardTitle className="text-accent neon-text">Telegram</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Real-time discussions and community-driven initiatives.
                  </p>
                  <Button className="neon-button hover-glow w-full">
                    Join Chat <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="cyberpunk-card text-center">
                <CardHeader>
                  <Users className="w-12 h-12 mx-auto text-secondary mb-4" />
                  <CardTitle className="text-secondary neon-text">Discord</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Connect with the community and participate in events.
                  </p>
                  <Button className="neon-button hover-glow w-full">
                    Join Server <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How to Buy Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text text-accent">
              How to Buy CATZ
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Ready to join the feline revolution? Follow these simple steps to get your paws on some gains.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Set up Wallet", desc: "Download Phantom, Solflare, or Trust Wallet" },
              { step: "2", title: "Visit Pump.fun", desc: "Navigate to the official Pump.fun website" },
              { step: "3", title: "Find CATZ", desc: "Search for CryptoCatz (CATZ) token" },
              { step: "4", title: "Swap & Hold", desc: "Exchange SOL for CATZ and join the litter" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="cyberpunk-card text-center h-full">
                  <CardHeader>
                    <div className="w-12 h-12 mx-auto bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl neon-text mb-4">
                      {item.step}
                    </div>
                    <CardTitle className="text-primary neon-text">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button size="lg" className="neon-button text-xl px-12 py-6 hover-glow">
              Buy CATZ Now
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h3 className="text-3xl font-bold neon-text text-primary mb-4">CryptoCatz</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                CryptoCatz (CATZ) is a meme coin intended for entertainment purposes only. 
                Always do your own research and invest responsibly.
              </p>
            </motion.div>

            <div className="flex justify-center space-x-6 mb-8">
              <Button variant="ghost" size="lg" className="hover-glow">
                <Twitter className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="lg" className="hover-glow">
                <MessageCircle className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="lg" className="hover-glow">
                <Users className="w-6 h-6" />
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              © 2025 CryptoCatz. All rights reserved. Built with chaos and neon dreams.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

