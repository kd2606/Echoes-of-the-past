import { motion } from 'motion/react';
import { Sparkles, ThumbsUp, Share2, MessageCircle, BookOpen } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const blogPosts = [
  {
    id: 1,
    title: 'The Temple That Laughs at Gravity: Konark\'s Engineering Marvel',
    category: 'Myth Busting',
    author: 'Dr. Priya Sharma',
    date: 'Oct 1, 2025',
    excerpt: 'How did ancient architects build a 200-ton stone chariot without modern cranes? The answer will surprise you!',
    image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    likes: 1247,
    comments: 89,
    readTime: '5 min'
  },
  {
    id: 2,
    title: '10 Temple Secrets Your History Teacher Never Told You',
    category: 'Temple Trivia',
    author: 'Arjun Patel',
    date: 'Sep 28, 2025',
    excerpt: 'From hidden passages to acoustic marvels, these temple facts will blow your mind!',
    image: 'https://images.unsplash.com/photo-1672215051407-6e05138da3a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    likes: 2341,
    comments: 156,
    readTime: '8 min'
  },
  {
    id: 3,
    title: 'Why Ancient Architects Were Better at Math Than You',
    category: 'Myth Busting',
    author: 'Sanjay Kumar',
    date: 'Sep 25, 2025',
    excerpt: 'The Fibonacci sequence, golden ratio, and astronomical alignments hidden in temple designs.',
    image: 'https://images.unsplash.com/photo-1704788564069-d54cab4169aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    likes: 1876,
    comments: 203,
    readTime: '6 min'
  },
  {
    id: 4,
    title: 'The Mystery of the Musical Pillars',
    category: 'Temple Trivia',
    author: 'Lakshmi Iyer',
    date: 'Sep 22, 2025',
    excerpt: 'Tap these stone pillars and they sing! How did they do it without smartphones?',
    image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    likes: 3102,
    comments: 287,
    readTime: '4 min'
  },
  {
    id: 5,
    title: 'When Gods Went Shopping: Temple Marketplaces',
    category: 'User Stories',
    author: 'Community',
    date: 'Sep 20, 2025',
    excerpt: 'Ancient temple bazaars were the original malls - complete with jewelry, spices, and divine blessings!',
    image: 'https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    likes: 987,
    comments: 64,
    readTime: '7 min'
  },
  {
    id: 6,
    title: 'The Temple Cats Who Think They Own the Place',
    category: 'User Stories',
    author: 'Rohan Desai',
    date: 'Sep 18, 2025',
    excerpt: 'Meet the furry guardians who have protected these sacred spaces for generations!',
    image: 'https://images.unsplash.com/photo-1701665837448-cdbb9fab5a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    likes: 4567,
    comments: 412,
    readTime: '3 min'
  },
];

// Videos removed as per user request

export function HumorousHistory() {
  return (
    <section id="stories" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-[#d4af37] text-white">Fun & Educational</Badge>
          <h2 className="text-4xl mb-4">Humorous History</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ancient stories told with modern wit - because history doesn't have to be boring!
          </p>
        </motion.div>

        <Tabs defaultValue="articles" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="articles">
              <BookOpen className="w-4 h-4 mr-2" />
              Articles
            </TabsTrigger>
            <TabsTrigger value="trivia">
              <Sparkles className="w-4 h-4 mr-2" />
              Trivia
            </TabsTrigger>
          </TabsList>

          {/* Articles Tab */}
          <TabsContent value="articles">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-xl transition-all group cursor-pointer h-full flex flex-col">
                    <CardHeader className="p-0">
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <Badge className="absolute top-3 left-3 bg-accent text-white">
                          {post.category}
                        </Badge>
                        <div className="absolute top-3 right-3 bg-card/90 px-2 py-1 rounded text-xs">
                          {post.readTime}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 flex-1">
                      <h3 className="mb-2 group-hover:text-accent transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 border-t border-border">
                      <div className="flex items-center justify-between w-full text-sm">
                        <button className="flex items-center gap-1 hover:text-accent transition-colors">
                          <ThumbsUp className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-1 hover:text-accent transition-colors">
                          <MessageCircle className="w-4 h-4" />
                          <span>{post.comments}</span>
                        </button>
                        <button className="flex items-center gap-1 hover:text-accent transition-colors">
                          <Share2 className="w-4 h-4" />
                          <span>Share</span>
                        </button>
                      </div>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>



          {/* Trivia Tab */}
          <TabsContent value="trivia">
            <div className="max-w-4xl mx-auto space-y-6">
              <Card className="bg-gradient-to-br from-accent/10 to-primary/10">
                <CardContent className="p-8 text-center">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 text-accent" />
                  <h3 className="mb-4">Daily Temple Trivia</h3>
                  <p className="text-muted-foreground mb-6">
                    Test your knowledge and compete with history enthusiasts worldwide!
                  </p>
                  <Button className="bg-accent hover:bg-accent/90 text-white">
                    Start Trivia Challenge
                  </Button>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-6">
                    <h4 className="mb-3">🎯 Quick Facts</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• India has over 2 million temples</li>
                      <li>• The tallest temple is 216 feet high</li>
                      <li>• Some temples are 2000+ years old</li>
                      <li>• Temple architecture influenced global design</li>
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h4 className="mb-3">🏆 Top Contributors</h4>
                    <ul className="space-y-2 text-sm">
                      <li>1. Rohan D. - 1,247 points</li>
                      <li>2. Priya S. - 1,089 points</li>
                      <li>3. Arjun P. - 892 points</li>
                      <li>4. Lakshmi I. - 756 points</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
