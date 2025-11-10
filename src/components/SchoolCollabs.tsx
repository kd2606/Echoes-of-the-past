import { motion } from 'motion/react';
import { GraduationCap, Users, BookOpen, CheckCircle, Star, Building } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

const pricingTiers = [
  {
    name: 'Classroom',
    price: '₹4,999',
    period: '/month',
    students: 'Up to 50 students',
    features: [
      'Basic VR modules',
      '10 temple virtual tours',
      'Teacher dashboard',
      'Email support',
      'Monthly usage reports'
    ]
  },
  {
    name: 'School',
    price: '₹14,999',
    period: '/month',
    students: 'Up to 500 students',
    features: [
      'All Classroom features',
      'Advanced VR modules',
      '30+ temple tours',
      'Custom learning paths',
      'Priority support',
      'Quarterly training sessions'
    ],
    popular: true
  },
  {
    name: 'District',
    price: 'Custom',
    period: 'pricing',
    students: 'Unlimited students',
    features: [
      'All School features',
      'White-label option',
      'Custom content creation',
      'Dedicated account manager',
      '24/7 support',
      'On-site training'
    ]
  }
];

const testimonials = [
  {
    school: 'Delhi Public School',
    location: 'New Delhi',
    teacher: 'Mrs. Anjali Verma',
    role: 'History Department Head',
    quote: 'Our students are now engaged like never before! The VR tours bring history to life.',
    rating: 5
  },
  {
    school: 'Kendriya Vidyalaya',
    location: 'Mumbai',
    teacher: 'Mr. Rajesh Kumar',
    role: 'Principal',
    quote: 'An invaluable resource for teaching Indian heritage. Highly recommended!',
    rating: 5
  },
  {
    school: 'DAV Public School',
    location: 'Bangalore',
    teacher: 'Dr. Priya Singh',
    role: 'Social Studies Teacher',
    quote: 'The interactive modules have improved student performance by 40%!',
    rating: 5
  }
];

const caseStudies = [
  {
    title: 'Increased Engagement by 85%',
    school: 'Modern School, Kolkata',
    description: 'Students showed 85% more engagement using VR temple tours vs traditional textbooks',
    image: '📊'
  },
  {
    title: 'Improved Test Scores',
    school: 'St. Xavier\'s, Chennai',
    description: 'History test scores improved by 32% after implementing our VR curriculum',
    image: '📈'
  },
  {
    title: 'Teacher Satisfaction',
    school: 'Ryan International, Pune',
    description: '95% of teachers reported better classroom participation and student interest',
    image: '⭐'
  }
];

export function SchoolCollabs() {
  return (
    <section id="schools" className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-[var(--temple-deep-blue)] text-white">
            <GraduationCap className="w-4 h-4 mr-1" />
            For Educators
          </Badge>
          <h2 className="text-4xl mb-4">School Collaborations</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transform history education with immersive VR experiences and interactive learning modules
          </p>
        </motion.div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: BookOpen, title: 'CBSE Aligned', description: 'Curriculum-mapped content for Classes 6-12' },
            { icon: Users, title: 'Easy Integration', description: 'Works with existing LMS & classroom setups' },
            { icon: Building, title: 'Proven Results', description: '500+ schools trust our platform' }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-[var(--temple-saffron)]/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <benefit.icon className="w-8 h-8 text-[var(--temple-saffron)]" />
                  </div>
                  <h3 className="mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Pricing Tiers */}
        <div className="mb-16">
          <h3 className="text-center mb-8">Flexible Pricing Plans</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`h-full ${tier.popular ? 'border-2 border-[var(--temple-saffron)] shadow-xl scale-105' : ''}`}>
                  <CardHeader className="text-center pb-4">
                    {tier.popular && (
                      <Badge className="mb-2 bg-[var(--temple-saffron)] text-white">Most Popular</Badge>
                    )}
                    <h3 className="text-2xl mb-2">{tier.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{tier.students}</p>
                    <div>
                      <span className="text-4xl">{tier.price}</span>
                      <span className="text-muted-foreground">{tier.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      {tier.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-[var(--temple-saffron)] flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      className={`w-full ${tier.popular ? 'bg-[var(--temple-saffron)] hover:bg-[var(--temple-saffron)]/90 text-white' : ''}`}
                      variant={tier.popular ? 'default' : 'outline'}
                    >
                      Request Demo
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-16">
          <h3 className="text-center mb-8">Success Stories</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="text-6xl mb-4">{study.image}</div>
                    <h4 className="mb-2">{study.title}</h4>
                    <p className="text-xs text-[var(--temple-saffron)] mb-3">{study.school}</p>
                    <p className="text-sm text-muted-foreground">{study.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-center mb-8">What Educators Say</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[var(--temple-gold)] text-[var(--temple-gold)]" />
                      ))}
                    </div>
                    <p className="text-sm mb-4 italic">"{testimonial.quote}"</p>
                    <div className="pt-4 border-t border-border">
                      <p className="mb-1">{testimonial.teacher}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs text-[var(--temple-saffron)]">{testimonial.school}, {testimonial.location}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Demo Request Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-[var(--temple-saffron)]/5 to-muted/20">
            <CardHeader className="text-center">
              <h3 className="text-2xl mb-2">Request a Demo</h3>
              <p className="text-muted-foreground">
                See how Echoes of the Past can transform your classroom
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="school-name">School Name *</Label>
                  <Input id="school-name" placeholder="Enter school name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Your Name *</Label>
                  <Input id="contact-name" placeholder="Enter your name" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" placeholder="+91 " />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="students">Approximate Number of Students</Label>
                <Input id="students" placeholder="e.g., 200" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Tell us about your requirements</Label>
                <Textarea
                  id="message"
                  placeholder="Share your goals and how we can help..."
                  rows={4}
                />
              </div>
              <Button className="w-full bg-[#ff8533] hover:bg-[#e67429]">
                Submit Demo Request
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                We'll get back to you within 24 hours
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
