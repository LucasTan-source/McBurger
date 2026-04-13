/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu as MenuIcon, 
  X, 
  ShoppingBag, 
  MapPin, 
  Smartphone, 
  Star, 
  Clock, 
  CreditCard, 
  ChevronRight, 
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Search,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

// --- Mock Data ---

const MENU_ITEMS = [
  {
    id: 1,
    name: "The Grand McBurger",
    description: "Double flame-grilled beef patties, secret sauce, melted cheddar.",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    category: "Burgers",
    popular: true
  },
  {
    id: 2,
    name: "Crispy Golden Fries",
    description: "Hand-cut potatoes, sea salt, served piping hot.",
    price: 3.49,
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&q=80&w=800",
    category: "Sides",
    popular: true
  },
  {
    id: 3,
    name: "Classic Vanilla Shake",
    description: "Real dairy ice cream, whipped cream, and a cherry.",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800",
    category: "Drinks",
    popular: true
  },
  {
    id: 4,
    name: "Spicy Zinger Wrap",
    description: "Crispy chicken, jalapeños, spicy mayo in a toasted tortilla.",
    price: 6.49,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800",
    category: "Wraps",
    popular: false
  }
];

const DEALS = [
  {
    id: 1,
    title: "Family Feast Bundle",
    description: "4 Burgers, 2 Large Fries, 4 Drinks & 10 Nuggets.",
    discount: "Save 25%",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Midnight Craving Deal",
    description: "Any Burger + Drink for just $9.99 after 10 PM.",
    discount: "Limited Time",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800"
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-brand-yellow font-black text-2xl italic">M</div>
            <span className={`font-heading font-extrabold text-xl tracking-tighter ${isScrolled ? 'text-brand-red' : 'text-white'}`}>McBURGER</span>
          </a>
          <div className="hidden md:flex items-center gap-6">
            {['Menu', 'Deals', 'Locations', 'App', 'Rewards'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`font-medium text-sm hover:text-brand-red transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'}`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={isScrolled ? 'text-gray-700' : 'text-white'}>
                <ShoppingBag className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Your Order</SheetTitle>
                <SheetDescription>Review your items before checkout.</SheetDescription>
              </SheetHeader>
              <div className="py-8 flex flex-col items-center justify-center text-center gap-4">
                <ShoppingBag className="w-12 h-12 text-gray-300" />
                <p className="text-gray-500">Your cart is empty. Let's add some delicious food!</p>
                <Button className="bg-brand-red hover:bg-red-700 text-white w-full">Browse Menu</Button>
              </div>
            </SheetContent>
          </Sheet>
          
          <Button className="hidden sm:flex bg-brand-yellow hover:bg-yellow-500 text-brand-red font-bold rounded-full px-6">
            Order Now
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={`md:hidden ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
                <MenuIcon className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-8">
                {['Home', 'Menu', 'Deals', 'Locations', 'App', 'Rewards'].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-2xl font-heading font-bold text-gray-800 hover:text-brand-red">
                    {item}
                  </a>
                ))}
                <Separator />
                <Button className="bg-brand-red hover:bg-red-700 text-white w-full py-6 text-lg font-bold">
                  Order Now
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden bg-brand-red">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1920" 
          alt="Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white space-y-6"
        >
          <Badge className="bg-brand-yellow text-brand-red font-bold px-4 py-1 text-sm border-none">
            NEW: THE TRIPLE STACKER IS HERE!
          </Badge>
          <h1 className="text-6xl md:text-8xl font-heading font-black tracking-tighter leading-[0.9]">
            HOT.<br />FRESH.<br /><span className="text-brand-yellow">FAST.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-lg font-medium">
            The world's favorite burgers, delivered to your doorstep in under 30 minutes.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="bg-brand-yellow hover:bg-yellow-500 text-brand-red font-black text-lg px-8 py-7 rounded-full shadow-xl shadow-black/20 group">
              Order Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-brand-red font-bold text-lg px-8 py-7 rounded-full">
              Download App
            </Button>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium pt-4">
            <MapPin className="w-4 h-4 text-brand-yellow" />
            <span>Find nearest outlet:</span>
            <button className="underline hover:text-brand-yellow transition-colors">Detect my location</button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-yellow/20 rounded-full blur-3xl" />
          <img 
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000" 
            alt="Signature Burger" 
            className="relative z-10 w-full drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]"
            referrerPolicy="no-referrer"
          />
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 z-20 bg-white p-4 rounded-2xl shadow-2xl rotate-12"
          >
            <div className="text-brand-red font-black text-4xl leading-none">$8.99</div>
            <div className="text-gray-500 text-xs font-bold uppercase tracking-widest">Limited Time</div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
};

const MenuPreview = () => {
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight text-gray-900">
              CRAVE-WORTHY <span className="text-brand-red">FAVORITES</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl">
              From our signature burgers to our world-famous fries, discover what makes us the world's favorite.
            </p>
          </div>
          <Button variant="link" className="text-brand-red font-bold text-lg p-0 h-auto group">
            View Full Menu <ChevronRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden rounded-3xl h-full flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {item.popular && (
                    <Badge className="absolute top-4 left-4 bg-brand-yellow text-brand-red font-bold border-none">
                      BEST SELLER
                    </Badge>
                  )}
                </div>
                <CardHeader className="p-6 pb-2">
                  <div className="flex justify-between items-start gap-2">
                    <CardTitle className="text-xl font-bold leading-tight">{item.name}</CardTitle>
                    <span className="text-brand-red font-black text-lg">${item.price}</span>
                  </div>
                  <CardDescription className="text-gray-500 line-clamp-2 mt-2">
                    {item.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="p-6 pt-auto mt-auto">
                  <Button className="w-full bg-gray-100 hover:bg-brand-red hover:text-white text-gray-900 font-bold rounded-xl transition-colors gap-2">
                    <Plus className="w-4 h-4" /> Add to Order
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Promotions = () => {
  return (
    <section id="deals" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight text-gray-900 uppercase italic">
            Hot <span className="text-brand-red">Deals</span> Just For You
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Save big with our exclusive bundles and limited-time offers. Grab them before they're gone!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {DEALS.map((deal) => (
            <div key={deal.id} className="relative group overflow-hidden rounded-[2.5rem] h-[400px]">
              <img 
                src={deal.image} 
                alt={deal.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end text-white space-y-4">
                <Badge className="w-fit bg-brand-yellow text-brand-red font-bold border-none text-sm px-4 py-1">
                  {deal.discount}
                </Badge>
                <h3 className="text-4xl font-heading font-black leading-tight">{deal.title}</h3>
                <p className="text-white/80 text-lg max-w-md">{deal.description}</p>
                <Button className="w-fit bg-white text-brand-red hover:bg-brand-yellow hover:text-brand-red font-bold px-8 py-6 rounded-full text-lg">
                  Claim Deal
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AppRewards = () => {
  return (
    <section id="app" className="py-24 bg-brand-yellow overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-heading font-black tracking-tight text-brand-red leading-none">
                GET REWARDED FOR <br />EVERY BITE.
              </h2>
              <p className="text-brand-red/80 text-xl font-medium max-w-lg">
                Download the McBurger app to unlock exclusive deals, earn points on every order, and skip the line with mobile ordering.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: Star, title: "Earn Points", desc: "10 points for every $1 spent" },
                { icon: Clock, title: "Skip the Line", desc: "Order ahead & pick up in-store" },
                { icon: Smartphone, title: "App Exclusive", desc: "Deals you won't find anywhere else" },
                { icon: CreditCard, title: "Easy Pay", desc: "One-tap checkout with saved cards" }
              ].map((feature, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                    <feature.icon className="w-6 h-6 text-brand-red" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-red text-lg">{feature.title}</h4>
                    <p className="text-brand-red/70 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-black hover:bg-gray-900 text-white rounded-2xl px-8 py-8 h-auto flex flex-col items-start gap-0">
                <span className="text-[10px] uppercase font-bold opacity-60">Download on the</span>
                <span className="text-xl font-bold">App Store</span>
              </Button>
              <Button size="lg" className="bg-black hover:bg-gray-900 text-white rounded-2xl px-8 py-8 h-auto flex flex-col items-start gap-0">
                <span className="text-[10px] uppercase font-bold opacity-60">Get it on</span>
                <span className="text-xl font-bold">Google Play</span>
              </Button>
            </div>
          </div>

          <div className="relative">
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 max-w-[320px] mx-auto"
            >
              <div className="bg-black rounded-[3rem] p-4 shadow-2xl border-[8px] border-black">
                <div className="bg-white rounded-[2.5rem] overflow-hidden aspect-[9/19] relative">
                  <div className="p-6 space-y-6">
                    <div className="flex justify-between items-center">
                      <div className="w-8 h-8 bg-brand-red rounded-full flex items-center justify-center text-brand-yellow font-black text-xs italic">M</div>
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <ShoppingBag className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <h5 className="text-2xl font-black tracking-tight">Hello, Foodie!</h5>
                      <p className="text-gray-500 text-xs">You have 1,240 points</p>
                    </div>
                    <div className="bg-brand-red rounded-2xl p-4 text-white space-y-2">
                      <div className="text-xs font-bold uppercase tracking-widest opacity-80">Current Deal</div>
                      <div className="text-xl font-bold">Free Large Fries</div>
                      <div className="text-[10px] opacity-60">With any burger purchase</div>
                    </div>
                    <div className="space-y-4">
                      <h6 className="font-bold text-sm">Recent Orders</h6>
                      <div className="flex gap-3 items-center bg-gray-50 p-3 rounded-xl">
                        <div className="w-10 h-10 bg-gray-200 rounded-lg overflow-hidden">
                          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=100" alt="Burger" />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-bold">Grand McBurger</div>
                          <div className="text-[10px] text-gray-400">Ordered 2 days ago</div>
                        </div>
                        <Button size="sm" className="h-7 w-7 rounded-full bg-brand-yellow text-brand-red p-0">
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t flex items-center justify-around px-4">
                    <div className="w-6 h-6 bg-brand-red rounded-full" />
                    <div className="w-6 h-6 bg-gray-100 rounded-full" />
                    <div className="w-6 h-6 bg-gray-100 rounded-full" />
                    <div className="w-6 h-6 bg-gray-100 rounded-full" />
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] aspect-square bg-white/20 rounded-full blur-3xl -z-0" />
          </div>
        </div>
      </div>
    </section>
  );
};

const LocationDelivery = () => {
  return (
    <section id="locations" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] rounded-[3rem] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
              alt="Map Placeholder" 
              className="w-full h-full object-cover grayscale opacity-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-sm text-center space-y-4 border-4 border-brand-yellow">
                <MapPin className="w-12 h-12 text-brand-red mx-auto" />
                <h3 className="text-2xl font-bold">Find a McBurger</h3>
                <p className="text-gray-500">There are 12 outlets near your current location.</p>
                <div className="flex gap-2">
                  <Input placeholder="Enter your zip code" className="rounded-xl" />
                  <Button className="bg-brand-red hover:bg-red-700 text-white rounded-xl">Search</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight text-gray-900 leading-none">
                WE'RE RIGHT <br /><span className="text-brand-red">WHERE YOU ARE.</span>
              </h2>
              <p className="text-gray-500 text-lg">
                Whether you want to dine-in, grab a quick takeaway, or have it delivered to your couch, we've got you covered.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { title: "Dine-In & Takeaway", desc: "Visit any of our 15,000+ global locations.", icon: MapPin },
                { title: "McBurger Delivery", desc: "Order through our app for the fastest delivery.", icon: Clock },
                { title: "Delivery Partners", desc: "Find us on UberEats, DoorDash, and Grubhub.", icon: Smartphone }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-brand-yellow transition-all group cursor-pointer">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-md group-hover:bg-brand-yellow transition-colors">
                    <item.icon className="w-7 h-7 text-brand-red" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-gray-900">{item.title}</h4>
                    <p className="text-gray-500">{item.desc}</p>
                  </div>
                  <ChevronRight className="ml-auto w-6 h-6 text-gray-300 group-hover:text-brand-red transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-24 bg-brand-red text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 text-center">
          <div className="space-y-2">
            <div className="text-6xl font-black font-heading text-brand-yellow tracking-tighter">50M+</div>
            <div className="text-xl font-bold uppercase tracking-widest opacity-80">Happy Customers Daily</div>
          </div>
          <div className="space-y-2">
            <div className="text-6xl font-black font-heading text-brand-yellow tracking-tighter">120+</div>
            <div className="text-xl font-bold uppercase tracking-widest opacity-80">Countries Served</div>
          </div>
          <div className="space-y-2">
            <div className="text-6xl font-black font-heading text-brand-yellow tracking-tighter">15K+</div>
            <div className="text-xl font-bold uppercase tracking-widest opacity-80">Global Outlets</div>
          </div>
        </div>

        <Separator className="my-16 bg-white/20" />

        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-8 h-8 fill-brand-yellow text-brand-yellow" />
            ))}
          </div>
          <h3 className="text-3xl md:text-4xl font-heading font-bold italic leading-tight">
            "The best burger I've ever had delivered. It arrived hot, fresh, and exactly how I ordered it. McBurger is my go-to for every game night!"
          </h3>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-yellow overflow-hidden">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="Customer" />
            </div>
            <div className="text-left">
              <div className="font-bold text-lg">David Chen</div>
              <div className="text-white/60 text-sm">Loyal Customer since 2018</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SpeedConvenience = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight text-gray-900">
            WHY <span className="text-brand-red">McBURGER?</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            We've spent decades perfecting the art of the fast-food experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Lightning Fast", desc: "Average delivery time of 24 minutes.", icon: Clock },
            { title: "Quality First", desc: "100% fresh ingredients, always.", icon: Star },
            { title: "Easy Ordering", desc: "Order in 3 taps via our mobile app.", icon: Smartphone },
            { title: "Secure Pay", desc: "All major payment methods accepted.", icon: CreditCard }
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-[2rem] bg-gray-50 text-center space-y-4 hover:bg-brand-yellow/10 transition-colors border border-transparent hover:border-brand-yellow">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                <item.icon className="w-8 h-8 text-brand-red" />
              </div>
              <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-brand-yellow font-black text-2xl italic">M</div>
              <span className="font-heading font-extrabold text-xl tracking-tighter">McBURGER</span>
            </a>
            <p className="text-gray-400 max-w-xs">
              Serving the world's favorite burgers since 1954. Quality you can trust, speed you can rely on.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-red transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              {['Menu', 'Deals', 'Locations', 'App', 'Rewards'].map((item) => (
                <li key={item}><a href="#" className="hover:text-brand-yellow transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold">Support</h4>
            <ul className="space-y-4 text-gray-400">
              {['Contact Us', 'Careers', 'Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <li key={item}><a href="#" className="hover:text-brand-yellow transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold">Join the Newsletter</h4>
            <p className="text-gray-400">Get exclusive deals and news delivered to your inbox.</p>
            <div className="flex gap-2">
              <Input placeholder="Email address" className="bg-gray-800 border-none text-white rounded-xl" />
              <Button className="bg-brand-red hover:bg-red-700 text-white rounded-xl">Join</Button>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-800 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© 2026 McBurger Global Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-yellow selection:text-brand-red">
      <Navbar />
      <main>
        <Hero />
        <MenuPreview />
        <Promotions />
        <AppRewards />
        <LocationDelivery />
        <SocialProof />
        <SpeedConvenience />
      </main>
      <Footer />
      
      {/* Floating Order Button for Mobile */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden">
        <Button className="w-full bg-brand-red hover:bg-red-700 text-white font-bold py-6 rounded-2xl shadow-2xl flex items-center justify-between px-8">
          <span className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" /> Order Now
          </span>
          <span className="bg-white/20 px-3 py-1 rounded-lg text-sm">0 Items</span>
        </Button>
      </div>
    </div>
  );
}
