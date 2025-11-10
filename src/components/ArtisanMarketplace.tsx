import { motion } from 'motion/react';
import { Star, ShoppingCart, MessageCircle, Heart, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Progress } from './ui/progress';

const artisans = [
  {
    id: 1,
    name: 'Ramesh Kumar',
    specialty: 'Stone Carvings',
    location: 'Mahabalipuram, Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    rating: 4.9,
    reviews: 247,
    sales: 1205,
    verified: true,
    featured: true
  },
  {
    id: 2,
    name: 'Priya Devi',
    specialty: 'Temple Miniatures',
    location: 'Jaipur, Rajasthan',
    image: 'https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    rating: 4.8,
    reviews: 189,
    sales: 892,
    verified: true,
    featured: false
  },
  {
    id: 3,
    name: 'Suresh Patel',
    specialty: 'Bronze Sculptures',
    location: 'Swamimalai, Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    rating: 5.0,
    reviews: 312,
    sales: 1567,
    verified: true,
    featured: true
  },
  {
    id: 4,
    name: 'Lakshmi Narayanan',
    specialty: 'Madhubani Temple Art',
    location: 'Bihar',
    image: 'https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    rating: 4.7,
    reviews: 156,
    sales: 678,
    verified: true,
    featured: false
  },
  {
    id: 5,
    name: 'Arjun Sharma',
    specialty: 'Wooden Temple Models',
    location: 'Kerala',
    image: 'https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    rating: 4.9,
    reviews: 203,
    sales: 945,
    verified: true,
    featured: false
  },
  {
    id: 6,
    name: 'Meera Iyer',
    specialty: 'Temple Jewelry',
    location: 'Thanjavur, Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    rating: 4.8,
    reviews: 421,
    sales: 2134,
    verified: true,
    featured: true
  },
];

const products = [
  { id: 1, name: 'Konark Sun Temple Replica', price: 4999, image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400', artisan: 'Ramesh Kumar' },
  { id: 2, name: 'Meenakshi Temple Miniature', price: 3499, image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400', artisan: 'Priya Devi' },
  { id: 3, name: 'Nataraja Bronze Statue', price: 8999, image: 'https://images.unsplash.com/photo-1704788564069-d54cab4169aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400', artisan: 'Suresh Patel' },
  { id: 4, name: 'Temple Wall Painting', price: 2499, image: 'https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400', artisan: 'Lakshmi Narayanan' },
];

export function ArtisanMarketplace() {
  const totalFundsRaised = 2847563;
  const fundingGoal = 5000000;
  const progressPercentage = (totalFundsRaised / fundingGoal) * 100;

  return (
    <section id="artisans" className="py-20 bg-gradient-to-b from-background to-[#fff5eb]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-[#d4af37] text-white">Support Local Artisans</Badge>
          <h2 className="text-4xl mb-4">Artisan Marketplace</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Authentic handcrafted temple replicas and art by master craftspeople
          </p>
        </motion.div>

        {/* Support Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-2 border-[color:var(--temple-gold)]">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-accent" />
                <h3>Community Impact Tracker</h3>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Funds Raised for Artisans</span>
                  <span>₹{totalFundsRaised.toLocaleString()} / ₹{fundingGoal.toLocaleString()}</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl text-accent mb-1">1,247</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
                <div>
                  <p className="text-2xl text-primary mb-1">156</p>
                  <p className="text-sm text-muted-foreground">Active Artisans</p>
                </div>
                <div>
                  <p className="text-2xl text-[color:var(--temple-gold)] mb-1">4.9★</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Featured Artisans */}
        <div className="mb-12">
          <h3 className="mb-6">Featured Master Artisans</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artisans.filter(a => a.featured).map((artisan, index) => (
              <motion.div
                key={artisan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
                  <CardHeader className="p-0">
                    <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-accent/20 to-primary/20">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-8xl">👨‍🎨</div>
                      </div>
                      {artisan.verified && (
                        <Badge className="absolute top-3 right-3 bg-[color:var(--temple-gold)] text-white">
                          ✓ Verified
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <h4 className="mb-1">{artisan.name}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{artisan.specialty}</p>
                    <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1">
                      📍 {artisan.location}
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[color:var(--temple-gold)] text-[color:var(--temple-gold)]" />
                        <span>{artisan.rating}</span>
                        <span className="text-muted-foreground">({artisan.reviews})</span>
                      </div>
                      <div className="text-muted-foreground">
                        {artisan.sales} sales
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 flex gap-2">
                    <Button className="flex-1 bg-accent hover:bg-accent/90 text-white" size="sm">
                      View Shop
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3>Trending Creations</h3>
            <Button variant="outline">View All Products</Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer h-full">
                  <CardHeader className="p-0">
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <button className="absolute top-3 right-3 w-8 h-8 bg-card rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <h4 className="mb-2 text-sm line-clamp-1">{product.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2">by {product.artisan}</p>
                    <p className="text-lg text-accent">₹{product.price.toLocaleString()}</p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white" size="sm">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-4">Secure Payment Options</p>
              <div className="flex flex-wrap justify-center items-center gap-6">
                <Badge variant="outline" className="text-sm">Stripe</Badge>
                <Badge variant="outline" className="text-sm">PayPal</Badge>
                <Badge variant="outline" className="text-sm">UPI</Badge>
                <Badge variant="outline" className="text-sm">Cards</Badge>
                <Badge variant="outline" className="text-sm">Net Banking</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
