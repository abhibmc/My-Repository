import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Award, Target, Eye, Heart, CheckCircle } from 'lucide-react';
import { team } from '../mock';

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-sky-600 to-cyan-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-white text-sky-600">About Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Leading Experts in Ophthalmic Equipment Service
            </h1>
            <p className="text-lg text-sky-100">
              15+ years of excellence in equipment service, repair, and refurbishment
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-slate-600 mb-4">
                  Founded in 2009, ABS Meditech has been at the forefront of ophthalmic equipment service and maintenance. 
                  What started as a small service center has grown into a trusted partner for eye care professionals across India.
                </p>
                <p className="text-slate-600 mb-4">
                  With over 15 years of experience, we specialize in servicing equipment from leading manufacturers including 
                  Zeiss, Nidek, Topcon, and Biomedix. Our team of factory-trained technicians ensures your equipment performs 
                  at its absolute best.
                </p>
                <p className="text-slate-600">
                  We're not just about repairs – we're about building lasting relationships with our clients and ensuring 
                  the highest standards of patient care through reliable equipment.
                </p>
              </div>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1581093458791-9d42e1c5e7ca?w=600&q=80" 
                  alt="Medical Equipment"
                  className="rounded-2xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-none shadow-lg">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mb-4">
                    <Target className="text-sky-600" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-slate-600">
                    To provide exceptional service and maintenance for ophthalmic equipment, ensuring eye care 
                    professionals have reliable tools to deliver the best patient outcomes. We are committed to 
                    technical excellence, quick turnaround times, and genuine parts.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mb-4">
                    <Eye className="text-sky-600" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-slate-600">
                    To be India's most trusted partner in ophthalmic equipment service and maintenance. We envision 
                    a future where every eye care facility has access to perfectly maintained equipment, enabling 
                    them to focus on what matters most – their patients.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-sky-600" size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Quality First</h3>
                <p className="text-sm text-slate-600">
                  We never compromise on quality. Every repair, every part, every calibration meets the highest standards.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-sky-600" size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Customer Care</h3>
                <p className="text-sm text-slate-600">
                  Your success is our success. We provide responsive, personalized service to every client.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-sky-600" size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Expertise</h3>
                <p className="text-sm text-slate-600">
                  Continuous training and factory certifications keep our team at the cutting edge of technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-slate-50">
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

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-sky-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-sky-100">Years in Business</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-sky-100">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div className="text-sky-100">Equipment Serviced</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-sky-100">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
