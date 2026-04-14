import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const RequestService = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    equipmentType: '',
    brand: '',
    model: '',
    serialNumber: '',
    issueDescription: '',
    priority: 'medium',
    preferredDate: ''
  });

  const brands = ['Zeiss', 'Nidek', 'Topcon', 'Biomedix', 'Other'];
  const equipmentTypes = [
    'Auto Refractometer',
    'OCT',
    'Slit Lamp',
    'Tonometer',
    'Fundus Camera',
    'YAG Laser',
    'Green Laser',
    'Microscope',
    'Optical Biometer',
    'Lens Meter',
    'Other'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock service request - save to localStorage
    const requests = JSON.parse(localStorage.getItem('serviceRequests') || '[]');
    const newRequest = {
      ...formData,
      id: `SR${String(requests.length + 1).padStart(3, '0')}`,
      status: 'Pending',
      requestDate: new Date().toISOString(),
      estimatedCompletion: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
    };
    
    requests.push(newRequest);
    localStorage.setItem('serviceRequests', JSON.stringify(requests));
    
    toast.success('Service request submitted successfully!');
    navigate('/dashboard');
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-sky-600 text-white">Service Request</Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Request Equipment Service
            </h1>
            <p className="text-slate-600">
              Fill out the form below and our team will get back to you within 24 hours
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="border-none shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <CheckCircle className="text-sky-600 flex-shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-sm">Quick Response</p>
                  <p className="text-xs text-slate-500">Within 24 hours</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <CheckCircle className="text-sky-600 flex-shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-sm">Expert Technicians</p>
                  <p className="text-xs text-slate-500">15+ years experience</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <CheckCircle className="text-sky-600 flex-shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-sm">Genuine Parts</p>
                  <p className="text-xs text-slate-500">With warranty</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle>Service Request Form</CardTitle>
              <CardDescription>Please provide detailed information about your equipment and issue</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2">Contact Information</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Dr. John Doe"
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
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="organization">Hospital/Clinic Name</Label>
                      <Input
                        id="organization"
                        placeholder="Eye Care Hospital"
                        value={formData.organization}
                        onChange={(e) => handleChange('organization', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Equipment Details */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2">Equipment Details</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="equipmentType">Equipment Type *</Label>
                      <Select value={formData.equipmentType} onValueChange={(value) => handleChange('equipmentType', value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select equipment type" />
                        </SelectTrigger>
                        <SelectContent>
                          {equipmentTypes.map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="brand">Brand *</Label>
                      <Select value={formData.brand} onValueChange={(value) => handleChange('brand', value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select brand" />
                        </SelectTrigger>
                        <SelectContent>
                          {brands.map(brand => (
                            <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="model">Model Number</Label>
                      <Input
                        id="model"
                        placeholder="AR-310A"
                        value={formData.model}
                        onChange={(e) => handleChange('model', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="serialNumber">Serial Number</Label>
                      <Input
                        id="serialNumber"
                        placeholder="SN123456"
                        value={formData.serialNumber}
                        onChange={(e) => handleChange('serialNumber', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Issue Description */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2">Issue Description</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="issueDescription">Describe the Issue *</Label>
                    <Textarea
                      id="issueDescription"
                      placeholder="Please describe the issue in detail..."
                      rows={5}
                      value={formData.issueDescription}
                      onChange={(e) => handleChange('issueDescription', e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="priority">Priority Level</Label>
                      <Select value={formData.priority} onValueChange={(value) => handleChange('priority', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low - Routine Maintenance</SelectItem>
                          <SelectItem value="medium">Medium - Non-Critical Issue</SelectItem>
                          <SelectItem value="high">High - Urgent/Critical</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="preferredDate">Preferred Service Date</Label>
                      <Input
                        id="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => handleChange('preferredDate', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex gap-4 pt-4">
                  <Button type="submit" className="flex-1 bg-sky-600 hover:bg-sky-700">
                    Submit Request
                  </Button>
                  <Button type="button" variant="outline" onClick={() => navigate('/')}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RequestService;
