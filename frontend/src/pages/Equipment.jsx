import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Search, Filter, ShoppingCart, CheckCircle, X, Shield, Calendar } from 'lucide-react';
import { refurbishedEquipment } from '../mock';
import { toast } from 'sonner';

const Equipment = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [cart, setCart] = useState([]);

  const filteredEquipment = refurbishedEquipment.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === 'all' || item.brand === selectedBrand;
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesBrand && matchesCategory;
  });

  const addToCart = (item) => {
    setCart([...cart, item]);
    toast.success(`${item.name} added to inquiry list!`);
  };

  const categories = [...new Set(refurbishedEquipment.map(item => item.category))];
  const brands = [...new Set(refurbishedEquipment.map(item => item.brand))];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-sky-600 to-cyan-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-white text-sky-600">Equipment Store</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Certified Refurbished Equipment
            </h1>
            <p className="text-lg text-sky-100">
              Premium quality refurbished ophthalmic equipment with warranty
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <Input
                  placeholder="Search equipment..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Brand" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Brands</SelectItem>
                  {brands.map(brand => (
                    <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEquipment.map((item) => (
              <Card key={item.id} className="hover:shadow-xl transition-shadow border-none overflow-hidden">
                <div className="relative">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  {!item.inStock && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Out of Stock
                    </div>
                  )}
                  <Badge className="absolute top-2 left-2 bg-sky-600">
                    {item.condition}
                  </Badge>
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{item.name}</CardTitle>
                      <CardDescription className="text-sm">{item.brand} • {item.year}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-sm text-slate-600 mb-4">{item.description}</p>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="text-sky-600" size={16} />
                    <span className="text-sm text-slate-600">{item.warranty} Warranty</span>
                  </div>
                  
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-sky-600">₹{item.price.toLocaleString('en-IN')}</span>
                    <span className="text-sm text-slate-400 line-through">₹{item.originalPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="mt-1">
                    <Badge variant="secondary" className="text-xs">
                      Save ₹{(item.originalPrice - item.price).toLocaleString('en-IN')}
                    </Badge>
                  </div>
                </CardContent>
                
                <CardFooter className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="flex-1" onClick={() => setSelectedEquipment(item)}>
                        View Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{selectedEquipment?.name}</DialogTitle>
                        <DialogDescription>{selectedEquipment?.brand} • {selectedEquipment?.category}</DialogDescription>
                      </DialogHeader>
                      {selectedEquipment && (
                        <div className="space-y-4">
                          <img src={selectedEquipment.image} alt={selectedEquipment.name} className="w-full h-64 object-cover rounded-lg" />
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-slate-500">Condition</p>
                              <p className="font-semibold">{selectedEquipment.condition}</p>
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Year</p>
                              <p className="font-semibold">{selectedEquipment.year}</p>
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Warranty</p>
                              <p className="font-semibold">{selectedEquipment.warranty}</p>
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Status</p>
                              <p className="font-semibold">{selectedEquipment.inStock ? 'In Stock' : 'Out of Stock'}</p>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-slate-500 mb-2">Description</p>
                            <p className="text-sm">{selectedEquipment.description}</p>
                          </div>
                          <div className="flex items-center justify-between pt-4 border-t">
                            <div>
                              <p className="text-3xl font-bold text-sky-600">₹{selectedEquipment.price.toLocaleString('en-IN')}</p>
                              <p className="text-sm text-slate-400 line-through">₹{selectedEquipment.originalPrice.toLocaleString('en-IN')}</p>
                            </div>
                            <Button 
                              className="bg-sky-600 hover:bg-sky-700"
                              disabled={!selectedEquipment.inStock}
                              onClick={() => addToCart(selectedEquipment)}
                            >
                              <ShoppingCart className="mr-2" size={18} />
                              Add to Inquiry
                            </Button>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                  
                  <Button 
                    className="flex-1 bg-sky-600 hover:bg-sky-700"
                    disabled={!item.inStock}
                    onClick={() => addToCart(item)}
                  >
                    <ShoppingCart className="mr-2" size={16} />
                    Inquire
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {filteredEquipment.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No equipment found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Buy Refurbished */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Why Buy Refurbished?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-sky-600" size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Cost Savings</h3>
                <p className="text-sm text-slate-600">Save up to 60% compared to brand new equipment</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-sky-600" size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Quality Assured</h3>
                <p className="text-sm text-slate-600">Thoroughly tested and certified with warranty</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-sky-600" size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Immediate Availability</h3>
                <p className="text-sm text-slate-600">No waiting time for manufacturing</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Equipment;
