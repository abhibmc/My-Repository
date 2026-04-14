import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '../mock';

const Blog = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-sky-600 to-cyan-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-white text-sky-600">Blog & Resources</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Industry Insights & Tips
            </h1>
            <p className="text-lg text-sky-100">
              Expert advice on equipment maintenance, buying guides, and technical insights
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-xl transition-shadow border-none overflow-hidden">
                  <div className="relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-3 left-3 bg-sky-600">
                      {post.category}
                    </Badge>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="text-lg hover:text-sky-600 transition-colors cursor-pointer">
                      {post.title}
                    </CardTitle>
                    <CardDescription>{post.excerpt}</CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                      <div className="flex items-center gap-1">
                        <User size={14} />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Calendar size={14} />
                        <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <Button variant="link" className="text-sky-600 p-0 h-auto group">
                        Read More
                        <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" size={14} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Placeholder for more posts */}
            <div className="text-center mt-12">
              <p className="text-slate-500 mb-4">More articles coming soon!</p>
              <Button variant="outline" className="border-sky-600 text-sky-600 hover:bg-sky-50">
                Subscribe to Newsletter
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Popular Topics</h2>
            <div className="flex flex-wrap gap-3 justify-center">
              <Badge variant="outline" className="text-sm py-2 px-4 cursor-pointer hover:bg-sky-50 hover:border-sky-600">
                Maintenance Tips
              </Badge>
              <Badge variant="outline" className="text-sm py-2 px-4 cursor-pointer hover:bg-sky-50 hover:border-sky-600">
                Buying Guides
              </Badge>
              <Badge variant="outline" className="text-sm py-2 px-4 cursor-pointer hover:bg-sky-50 hover:border-sky-600">
                Technical Guides
              </Badge>
              <Badge variant="outline" className="text-sm py-2 px-4 cursor-pointer hover:bg-sky-50 hover:border-sky-600">
                Industry News
              </Badge>
              <Badge variant="outline" className="text-sm py-2 px-4 cursor-pointer hover:bg-sky-50 hover:border-sky-600">
                Troubleshooting
              </Badge>
              <Badge variant="outline" className="text-sm py-2 px-4 cursor-pointer hover:bg-sky-50 hover:border-sky-600">
                Equipment Reviews
              </Badge>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
