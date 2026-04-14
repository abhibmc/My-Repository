import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { contactInfo } from '../mock';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast.success('Message sent successfully! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-sky-600 to-cyan-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-white text-sky-600">Contact Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-sky-100">
              Have a question? We're here to help. Reach out to our team.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="text-sky-600" size={24} />
                </div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <a href={`tel:${contactInfo.phone}`} className="text-sm text-sky-600 hover:underline">
                  {contactInfo.phone}
                </a>
                <p className="text-xs text-slate-500 mt-1">{contactInfo.workingHours}</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-sky-600" size={24} />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <a href={`mailto:${contactInfo.email}`} className="text-sm text-sky-600 hover:underline break-all">
                  {contactInfo.email}
                </a>
                <p className="text-xs text-slate-500 mt-1">We reply within 24 hours</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="text-sky-600" size={24} />
                </div>
                <h3 className="font-semibold mb-2">WhatsApp</h3>
                <a 
                  href={`https://wa.me/91${contactInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-sky-600 hover:underline"
                >
                  +91 {contactInfo.whatsapp}
                </a>
                <p className="text-xs text-slate-500 mt-1">Quick response</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-sky-600" size={24} />
                </div>
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-sm text-slate-600">{contactInfo.address}</p>
                <p className="text-xs text-slate-500 mt-1">Visit us during working hours</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Form */}
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle>Send us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        placeholder="What is this regarding?"
                        value={formData.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Your message..."
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-sky-600 hover:bg-sky-700">
                      <Send className="mr-2" size={18} />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Map & Additional Info */}
              <div className="space-y-6">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Business Hours</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Clock className="text-sky-600" size={20} />
                      <div>
                        <p className="font-semibold text-sm">Monday - Saturday</p>
                        <p className="text-sm text-slate-600">9:00 AM - 6:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="text-slate-400" size={20} />
                      <div>
                        <p className="font-semibold text-sm">Sunday</p>
                        <p className="text-sm text-slate-600">Closed</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Emergency Support</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-600 mb-4">
                      For urgent equipment breakdowns, we offer 24/7 emergency support. Call us anytime!
                    </p>
                    <div className="space-y-2">
                      <a href={`tel:${contactInfo.phone}`}>
                        <Button className="w-full bg-sky-600 hover:bg-sky-700">
                          <Phone className="mr-2" size={18} />
                          Call Now
                        </Button>
                      </a>
                      <a href={`https://wa.me/91${contactInfo.whatsapp}`} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="w-full border-sky-600 text-sky-600">
                          <MessageCircle className="mr-2" size={18} />
                          WhatsApp
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-lg bg-gradient-to-br from-sky-600 to-cyan-600 text-white">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-2">Need Service?</h3>
                    <p className="text-sm text-sky-100 mb-4">
                      Submit a service request and our team will contact you within 24 hours.
                    </p>
                    <a href="/request-service">
                      <Button className="w-full bg-white text-sky-600 hover:bg-sky-50">
                        Request Service
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
