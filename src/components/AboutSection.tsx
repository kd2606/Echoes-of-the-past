import { motion } from 'motion/react';
import { Target, Lightbulb, Shield, Eye, Layers, Gem, Heart, Compass, Sparkles, Mail, Users, Globe2 } from 'lucide-react';
import { Button } from './ui/button';

export function AboutSection() {
    return (
        <section id="about" className="py-24 bg-gradient-to-b from-background via-secondary/20 to-background overflow-hidden relative">
            <div className="container mx-auto px-4 relative z-10 space-y-32">

                {/* HERO SECTION */}
                <div className="text-center max-w-4xl mx-auto space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-4 text-accent"
                    >
                        <Sparkles className="w-4 h-4" />
                        <span className="text-sm font-medium tracking-wider uppercase">Our Story & Mission</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-[#d4af37] to-primary pb-2"
                    >
                        Where Ancient Temples Come Alive
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground leading-relaxed"
                    >
                        We built Echoes of the Past to do three things at once — preserve India's vanishing heritage through precise digital capture, bring it to life through immersive 3D and VR experiences, and connect every curious visitor to the artisans whose hands still carry these traditions forward.
                    </motion.p>
                </div>

                {/* MISSION & STATS */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div className="flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-4">
                            <Target className="w-5 h-5" />
                            <span>Our Purpose</span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold text-foreground">Curiosity That Creates Real-World Impact</h3>
                        <div className="space-y-4 text-muted-foreground text-lg">
                            <p>A gap has long existed between experiencing heritage digitally and actually supporting the communities that keep it alive. Millions explore temple architecture online — yet not a single rupee reaches the Thanjavur bronze caster whose art lives within those walls.</p>
                            <p>Echoes of the Past closes that gap. When you linger on a Nataraja sculpture inside our virtual Chola temple, our AI quietly surfaces the craftsperson who made it — right there, in context, without breaking your journey. Learning becomes giving, almost without trying.</p>
                            <p className="font-medium text-foreground border-l-4 border-accent pl-4 italic">This is the Phygital Preservation Pipeline: where digital curiosity pays real wages and online moments lift offline livelihoods.</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        <div className="bg-card p-8 rounded-2xl shadow-xl border border-border flex flex-col items-center text-center space-y-3 transform hover:-translate-y-2 transition-transform duration-300">
                            <Globe2 className="w-10 h-10 text-accent" />
                            <h4 className="text-4xl font-bold text-foreground">500+</h4>
                            <p className="text-sm text-muted-foreground">Historic temples digitally preserved with LiDAR precision</p>
                        </div>
                        <div className="bg-card p-8 rounded-2xl shadow-xl border border-border flex flex-col items-center text-center space-y-3 transform hover:-translate-y-2 transition-transform duration-300 sm:translate-y-8">
                            <Users className="w-10 h-10 text-[color:var(--temple-gold)]" />
                            <h4 className="text-4xl font-bold text-foreground">3,200+</h4>
                            <p className="text-sm text-muted-foreground">Artisans connected directly to curious learners</p>
                        </div>
                        <div className="bg-card p-8 rounded-2xl shadow-xl border border-border flex flex-col items-center text-center space-y-3 transform hover:-translate-y-2 transition-transform duration-300 sm:-translate-y-8">
                            <Lightbulb className="w-10 h-10 text-primary" />
                            <h4 className="text-4xl font-bold text-foreground">40+</h4>
                            <p className="text-sm text-muted-foreground">School programs running immersive heritage lessons</p>
                        </div>
                    </motion.div>
                </div>

                {/* THE PROBLEM WE SOLVED */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-secondary/40 rounded-3xl p-8 md:p-16 border border-border relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Shield className="w-64 h-64 text-foreground" />
                    </div>
                    <div className="relative z-10 max-w-4xl mx-auto space-y-8">
                        <div className="flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm">
                            <Eye className="w-5 h-5" />
                            <span>The Problem We Solved</span>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-bold text-foreground">Three Worlds That Never Talked to Each Other</h3>
                        <p className="text-xl text-muted-foreground">Heritage preservation stored data for researchers. E-commerce moved products with no story. Cultural education relied on flat books and passive videos. And master artisans — the living memory of those temples — struggled for visibility, dependent on middlemen who stripped away the meaning behind what they created.</p>
                        <blockquote className="text-2xl md:text-3xl font-serif italic text-foreground border-l-4 border-[color:var(--temple-gold)] pl-6 py-2 my-8">
                            "Right now, touching a digital temple column on screen does nothing beyond display. Clicking it won't lead anywhere tangible. That shift kills the flow."
                        </blockquote>
                        <p className="text-xl text-muted-foreground">We asked: what if every virtual step through an ancient site also carried the story of the people who built it, maintained it, and still live its tradition today? What if a glance became a bridge — from screen to workshop, from curiosity to commerce, from history to livelihood?</p>
                        <p className="text-xl font-medium text-foreground">The answer became Echoes of the Past — an AI-powered framework that blends immersive education, heritage archiving, and contextual artisan commerce into a single seamless experience.</p>
                    </div>
                </motion.div>

                {/* HOW IT WORKS */}
                <div className="space-y-16">
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-2">
                            <Layers className="w-5 h-5" />
                            <span>The Technology</span>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-bold text-foreground">How Echoes of the Past Works</h3>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">From laser scans to living commerce — four layers that work together seamlessly.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                step: "01",
                                title: "Phygital Preservation Pipeline",
                                desc: "Ground LiDAR maps every crack and contour while drones capture aerial textures. Together they produce photorealistic 3D models of monuments like the Sun Temple and Taj Mahal — accurate down to the millimeter, stored forever in digital form."
                            },
                            {
                                step: "02",
                                title: "Adaptive Cloud Rendering",
                                desc: "Our cloud engine adjusts polygon density and texture resolution in real time based on your connection speed. Whether you're on fiber in Mumbai or 2G in a rural classroom, the experience stays smooth and beautiful — no extra hardware required."
                            },
                            {
                                step: "03",
                                title: "Gaze-Triggered Commerce",
                                desc: "When your attention rests on a specific artifact for more than three seconds, our AI detects it. It searches our craft database for culturally linked handmade goods from artisans located near that monument — then surfaces a purchase option, lightly, without interrupting your exploration."
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="bg-card p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-all group"
                            >
                                <div className="text-5xl font-bold text-accent/20 mb-6 group-hover:text-accent/40 transition-colors">{item.step}</div>
                                <h4 className="text-xl font-bold text-foreground mb-4">{item.title}</h4>
                                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* THREE PILLARS */}
                <div className="space-y-16">
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-2">
                            <Gem className="w-5 h-5" />
                            <span>What We Stand For</span>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-bold text-foreground">Three Pillars, One Mission</h3>
                    </div>
                    <div className="space-y-8">
                        {[
                            {
                                title: "Heritage Preservation",
                                desc: "India's ancient monuments are disappearing — slowly, silently. We use LiDAR scanning and photogrammetry to create millimeter-accurate permanent digital records of temples, forts, and sacred sites. What erodes in time stands fixed in data forever."
                            },
                            {
                                title: "Immersive Education",
                                desc: "History should feel like memory, not memorization. Our curriculum-linked VR and 3D modules bring Chola temples, Mughal architecture, and Dravidian art into classrooms without expensive hardware — optimized for slow internet, built for every student."
                            },
                            {
                                title: "Artisan Commerce",
                                desc: "Every heritage site has living guardians — weavers, bronze casters, stone sculptors whose craft echoes the same traditions. We connect them directly to people who care, at the moment of care, turning digital discovery into economic dignity for communities that have always deserved better visibility."
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex flex-col md:flex-row gap-6 items-start bg-secondary/30 p-8 rounded-2xl border border-border"
                            >
                                <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                                    <Heart className="w-8 h-8 text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-bold text-foreground mb-3">{item.title}</h4>
                                    <p className="text-lg text-muted-foreground">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* TEAM */}
                <div className="bg-card rounded-3xl p-8 md:p-16 border border-border shadow-sm">
                    <div className="text-center space-y-4 mb-16">
                        <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-2">
                            <Users className="w-5 h-5" />
                            <span>The People Behind It</span>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-bold text-foreground">Built by Believers in Living Heritage</h3>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">A multidisciplinary team of technologists, historians, educators, and heritage advocates united by a single belief: the past is not gone — it just needs better tools to speak.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Heritage Science Team",
                                role: "LiDAR & Photogrammetry",
                                desc: "Archaeologists and geospatial engineers who design our capture pipelines and validate every 3D reconstruction against historical records."
                            },
                            {
                                name: "AI & Platform Engineering",
                                role: "Technology & Infrastructure",
                                desc: "The engineers who built our gaze-detection AI, adaptive rendering engine, and the seamless bridge between virtual exploration and real-world commerce."
                            },
                            {
                                name: "Artisan Relations",
                                role: "Community & Commerce",
                                desc: "A dedicated team working directly with craft communities — verifying provenance, documenting stories, and ensuring fair, direct economic pathways for every artisan."
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center space-y-4"
                            >
                                <div className="w-24 h-24 mx-auto bg-secondary rounded-full flex items-center justify-center shadow-inner text-3xl">🧑‍💻</div>
                                <h4 className="text-xl font-bold text-foreground">{item.name}</h4>
                                <p className="text-sm font-semibold text-accent uppercase tracking-wider">{item.role}</p>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* VALUES & CTA & Footer Contact */}
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h3 className="text-3xl font-bold text-foreground">What We Believe In</h3>
                        <ul className="grid sm:grid-cols-2 gap-4">
                            {[
                                "Precision over approximation",
                                "Direct artisan support",
                                "Access for all bandwidths",
                                "No monument left unrecorded",
                                "Learning that leaves a mark",
                                "Commerce with context",
                                "Local stories, global reach",
                                "Economic dignity for craftspeople"
                            ].map((val, i) => (
                                <li key={i} className="flex items-center gap-3 text-muted-foreground">
                                    <div className="w-2 h-2 rounded-full bg-[color:var(--temple-gold)]" />
                                    {val}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-12 p-8 bg-secondary/50 rounded-2xl border border-border">
                            <h4 className="text-2xl font-bold text-foreground mb-4">Get in Touch</h4>
                            <p className="text-muted-foreground mb-6">For any queries, support, or collaborations, reach out to us. We'll get back to you within 24 hours.</p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-foreground">
                                    <Mail className="w-5 h-5 text-accent" />
                                    <span>Lead Developer: <a href="mailto:dewangankrrish50@gmail.com" className="hover:text-primary transition-colors">dewangankrrish50@gmail.com</a></span>
                                </div>
                                <div className="flex items-center gap-3 text-foreground">
                                    <Users className="w-5 h-5 text-accent" />
                                    <span>Lead Contact: <a href="mailto:hetanshpanigrahi.official2006@gmail.com" className="hover:text-primary transition-colors">Hetansh Panigrahi</a></span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-br from-primary to-accent p-10 rounded-3xl text-white shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-black/10" />
                        <div className="relative z-10 space-y-8 text-center">
                            <h3 className="text-4xl font-bold">Start Your Journey Through India's Living Heritage</h3>
                            <p className="text-lg text-white/90">
                                Explore ancient temples in immersive 3D, learn from the stories within their stones, and support the artisans who keep those traditions alive today.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold shadow-lg">
                                    <Compass className="w-5 h-5 mr-2" />
                                    Explore Temples
                                </Button>
                                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20 font-semibold">
                                    Meet the Artisans
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
