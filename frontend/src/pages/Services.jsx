import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Search, Wrench, CheckCircle } from 'lucide-react';
import { services } from '../mock';

const Services = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');

  const filteredServices = services.filter(service => {
    const matchesSearch = service.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.equipment.some(eq => eq.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesBrand = selectedBrand === 'all' || service.brand === selectedBrand;
    return matchesSearch && matchesBrand;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-sky-600 to-cyan-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-white text-sky-600">Our Services</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Comprehensive Equipment Services
            </h1>
            <p className="text-lg text-sky-100">
              Expert repair, maintenance, and refurbishment for all major ophthalmic equipment brands
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <Input
                placeholder="Search by brand or equipment..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by Brand" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                <SelectItem value="Zeiss">Zeiss</SelectItem>
                <SelectItem value="Nidek">Nidek</SelectItem>
                <SelectItem value="Topcon">Topcon</SelectItem>
                <SelectItem value="Biomedix">Biomedix</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <Card key={service.id} className="hover:shadow-xl transition-shadow border-none">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                    <Wrench className="text-white" size={24} />
                  </div>
                  <CardTitle className="text-xl">{service.brand}</CardTitle>
                  <CardDescription>{service.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 mb-4">{service.description}</p>
                  
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="equipment" className="border-none">
                      <AccordionTrigger className="text-sm text-sky-600 hover:no-underline py-2">
                        View Equipment List ({service.equipment.length})
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2">
                          {service.equipment.map((eq, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                              <CheckCircle className="text-sky-600 flex-shrink-0 mt-0.5" size={16} />
                              <span>{eq}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No services found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">What We Offer</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-sky-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Preventive Maintenance</h3>
                  <p className="text-sm text-slate-600">Regular servicing to prevent breakdowns and ensure optimal performance</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-sky-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Emergency Repairs</h3>
                  <p className="text-sm text-slate-600">24/7 emergency repair services with quick response time</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-sky-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Calibration Services</h3>
                  <p className="text-sm text-slate-600">Precision calibration to ensure accurate diagnostics</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-sky-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">AMC Contracts</h3>
                  <p className="text-sm text-slate-600">Comprehensive annual maintenance contracts with priority support</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-sky-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Genuine Parts Supply</h3>
                  <p className="text-sm text-slate-600">Authentic parts with warranty for all major brands</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-sky-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Equipment Refurbishment</h3>
                  <p className="text-sm text-slate-600">Complete refurbishment with certification and warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
