import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { 
  Phone, Mail, ArrowRight, CheckCircle, Award, Users, 
  Clock, Shield, Star, MessageCircle, Wrench
} from 'lucide-react';
import { services, team, testimonials, contactInfo } from '../mock';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-sky-50 to-cyan-50 py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-200 opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-sky-600 text-white hover:bg-sky-700">
                Trusted Since 2009
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Expert Service for
                <span className="text-sky-600"> Ophthalmic Equipment</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Professional repair, maintenance, and refurbishment services for all major brands. 
                15+ years of experience ensuring your equipment performs at its best.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/request-service">
                  <Button size="lg" className="bg-sky-600 hover:bg-sky-700 text-white w-full sm:w-auto group">
                    Request Service
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                  </Button>
                </Link>
                <a href={`https://wa.me/91${contactInfo.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-sky-600 text-sky-600 hover:bg-sky-50 w-full sm:w-auto">
                    <MessageCircle className="mr-2" size={18} />
                    WhatsApp Us
                  </Button>
                </a>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-slate-200">
                <div>
                  <div className="text-3xl font-bold text-sky-600">15+</div>
                  <div className="text-sm text-slate-600">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-sky-600">500+</div>
                  <div className="text-sm text-slate-600">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-sky-600">24hr</div>
                  <div className="text-sm text-slate-600">Support</div>
                </div>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&q=80" 
                  alt="Medical Equipment"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-sky-200 rounded-full blur-3xl opacity-30"></div>
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-cyan-200 rounded-full blur-3xl opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-sky-600" size={28} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Certified Experts</h3>
                <p className="text-sm text-slate-600">Factory-trained technicians with 10+ years experience</p>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="text-sky-600" size={28} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Quick Turnaround</h3>
                <p className="text-sm text-slate-600">Most repairs completed within 24-48 hours</p>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-sky-600" size={28} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Genuine Parts</h3>
                <p className="text-sm text-slate-600">100% authentic parts with warranty</p>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-sky-600" size={28} />
                </div>
                <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
                <p className="text-sm text-slate-600">Round-the-clock customer support</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-sky-600 text-white">Our Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Comprehensive Equipment Solutions
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Expert service and repair for all major ophthalmic equipment brands
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="hover:shadow-xl transition-all duration-300 border-none group">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Wrench className="text-white" size={24} />
                  </div>
                  <CardTitle className="text-xl">{service.brand}</CardTitle>
                  <CardDescription>{service.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 mb-4">{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.equipment.slice(0, 4).map((eq, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {eq}
                      </Badge>
                    ))}
                    {service.equipment.length > 4 && (
                      <Badge variant="secondary" className="text-xs">
                        +{service.equipment.length - 4} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-sky-600 text-sky-600 hover:bg-sky-50">
                View All Services
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-sky-600 text-white">Our Team</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Meet Our Expert Engineers
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Factory-trained professionals with decades of combined experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member) => (
              <Card key={member.id} className="text-center hover:shadow-xl transition-shadow border-none">
                <CardContent className="p-6">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src={member.image} alt={member.name} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-sky-600 text-sm mb-2">{member.role}</p>
                  <Badge variant="secondary" className="mb-3">{member.experience}</Badge>
                  <p className="text-sm text-slate-600 mb-2">{member.specialization}</p>
                  <p className="text-xs text-slate-500">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-sky-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-sky-600 text-white">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Trusted by leading eye care professionals across India
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 mb-4 italic">"{testimonial.comment}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-slate-500">{testimonial.designation}</p>
                    <p className="text-xs text-sky-600">{testimonial.hospital}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-sky-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Service Your Equipment?
          </h2>
          <p className="text-lg mb-8 text-sky-100 max-w-2xl mx-auto">
            Get in touch with our expert team today for fast, reliable service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/request-service">
              <Button size="lg" className="bg-white text-sky-600 hover:bg-slate-100 w-full sm:w-auto">
                Request Service Now
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
            <a href={`tel:${contactInfo.phone}`}>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-sky-700 w-full sm:w-auto">
                <Phone className="mr-2" size={18} />
                Call: {contactInfo.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
