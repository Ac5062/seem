import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Button } from '../app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../app/components/ui/card';
import { Badge } from '../app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../app/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '../app/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../app/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../app/components/ui/table';
import { ArrowLeft, AlertTriangle, Star, Heart, TrendingDown, Building2, MapPin } from 'lucide-react';
import { medicines, pharmacies, medicinePrices, alternatives, reviews } from '../data/mockData';
import { motion } from 'motion/react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export function MedicineDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showPrescriptionWarning, setShowPrescriptionWarning] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const medicine = medicines.find(m => m.id === id);
  
  if (!medicine) {
    return (
      <div className="min-h-screen bg-muted flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <p className="text-center">Medicine not found</p>
            <Button onClick={() => navigate('/dashboard')} className="w-full mt-4">
              Go to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const medicinePriceData = medicinePrices.filter(mp => mp.medicineId === id);
  const pricesWithPharmacy = medicinePriceData.map(mp => ({
    ...mp,
    pharmacy: pharmacies.find(p => p.id === mp.pharmacyId)!
  })).sort((a, b) => a.finalPrice - b.finalPrice);

  const medicineAlternatives = alternatives
    .filter(alt => alt.originalMedicineId === id)
    .map(alt => ({
      ...alt,
      medicine: medicines.find(m => m.id === alt.alternativeMedicineId)!
    }));

  const medicineReviews = reviews.filter(r => r.medicineId === id);

  // Data for charts
  const priceTrendData = [
    { month: 'Jan', price: medicine.price * 1.1 },
    { month: 'Feb', price: medicine.price * 1.08 },
    { month: 'Mar', price: medicine.price * 1.05 },
    { month: 'Apr', price: medicine.price * 1.03 },
    { month: 'May', price: medicine.price * 1.02 },
    { month: 'Jun', price: medicine.price }
  ];

  const ratingDistribution = [
    { rating: '5 Stars', count: Math.floor(medicine.reviews * 0.6) },
    { rating: '4 Stars', count: Math.floor(medicine.reviews * 0.25) },
    { rating: '3 Stars', count: Math.floor(medicine.reviews * 0.1) },
    { rating: '2 Stars', count: Math.floor(medicine.reviews * 0.03) },
    { rating: '1 Star', count: Math.floor(medicine.reviews * 0.02) }
  ];

  const pharmacyPriceChartData = pricesWithPharmacy.map(item => ({
    name: item.pharmacy.name.split(' ')[0],
    price: item.finalPrice,
    distance: item.pharmacy.distance
  }));

  return (
    <div className="min-h-screen bg-muted">
      {/* Prescription Warning Dialog */}
      <Dialog open={showPrescriptionWarning} onOpenChange={setShowPrescriptionWarning}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-accent/10 p-2 rounded-full">
                <AlertTriangle className="w-6 h-6 text-accent" />
              </div>
              <DialogTitle>Prescription Required</DialogTitle>
            </div>
            <DialogDescription>
              This medicine requires a valid prescription from a licensed healthcare provider.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Alert className="bg-accent/10 border-accent">
              <AlertTriangle className="h-4 w-4 text-accent" />
              <AlertTitle>Important Safety Information</AlertTitle>
              <AlertDescription>
                Using prescription medicines without proper medical supervision can be dangerous.
                Please consult a doctor before purchasing this medication.
              </AlertDescription>
            </Alert>
            <div className="text-sm text-muted-foreground">
              <p className="font-semibold mb-2">Legal Compliance:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Valid prescription must be presented at pharmacy</li>
                <li>Prescription should be from a registered medical practitioner</li>
                <li>Self-medication can lead to serious health risks</li>
              </ul>
            </div>
            <Button onClick={() => setShowPrescriptionWarning(false)} className="w-full">
              I Understand
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{medicine.brand}</h1>
              <p className="text-muted-foreground">{medicine.genericName}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Prescription Warning Banner */}
        {medicine.isPrescriptionRequired && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Alert className="bg-accent/10 border-accent cursor-pointer" onClick={() => setShowPrescriptionWarning(true)}>
              <AlertTriangle className="h-4 w-4 text-accent" />
              <AlertTitle>Prescription Required</AlertTitle>
              <AlertDescription>
                This is a prescription-only medication. Click to learn more.
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overview Card */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">{medicine.brand}</CardTitle>
                    <CardDescription className="text-base">{medicine.genericName}</CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary">₹{medicine.price}</p>
                    <p className="text-sm text-muted-foreground">{medicine.packaging}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(medicine.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-medium">{medicine.rating}</span>
                    <span className="text-muted-foreground">({medicine.reviews} reviews)</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Manufacturer</p>
                      <p className="font-medium">{medicine.manufacturer}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium">{medicine.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Dosage</p>
                      <p className="font-medium">{medicine.dosage}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Packaging</p>
                      <p className="font-medium">{medicine.packaging}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Description</p>
                    <p>{medicine.description}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Salt Composition</p>
                    <div className="flex flex-wrap gap-2">
                      {medicine.saltComposition.map((salt, index) => (
                        <Badge key={index} variant="secondary">{salt}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="prices" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="prices">Price Comparison</TabsTrigger>
                <TabsTrigger value="alternatives">Alternatives</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="prices">
                <Card>
                  <CardHeader>
                    <CardTitle>Price Comparison Across Pharmacies</CardTitle>
                    <CardDescription>Compare prices and find the best deal near you</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {pricesWithPharmacy.length > 0 ? (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Pharmacy</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Discount</TableHead>
                            <TableHead>Final Price</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {pricesWithPharmacy.map((item, index) => (
                            <TableRow key={item.pharmacyId}>
                              <TableCell>
                                <div>
                                  <p className="font-medium">{item.pharmacy.name}</p>
                                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    {item.pharmacy.distance}km away
                                  </p>
                                </div>
                              </TableCell>
                              <TableCell>₹{item.price}</TableCell>
                              <TableCell>
                                {item.discount > 0 && (
                                  <Badge variant="secondary">{item.discount}% off</Badge>
                                )}
                              </TableCell>
                              <TableCell>
                                <span className="font-bold text-primary">₹{item.finalPrice}</span>
                                {index === 0 && (
                                  <Badge className="ml-2 bg-secondary">Lowest</Badge>
                                )}
                              </TableCell>
                              <TableCell>
                                <Badge variant={item.inStock ? "default" : "secondary"}>
                                  {item.inStock ? 'In Stock' : 'Out of Stock'}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        No price data available
                      </p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="alternatives">
                <Card>
                  <CardHeader>
                    <CardTitle>Affordable Generic Alternatives</CardTitle>
                    <CardDescription>Save money with these equivalent medicines</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {medicineAlternatives.length > 0 ? (
                      <div className="space-y-4">
                        {medicineAlternatives.map(alt => (
                          <Card
                            key={alt.id}
                            className="cursor-pointer hover:shadow-md transition-shadow"
                            onClick={() => navigate(`/medicine/${alt.medicine.id}`)}
                          >
                            <CardContent className="pt-6">
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <h4 className="font-semibold text-lg">{alt.medicine.brand}</h4>
                                  <p className="text-sm text-muted-foreground">{alt.medicine.genericName}</p>
                                  <div className="flex items-center gap-2 mt-2">
                                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                                    <span className="text-sm">{alt.medicine.rating}</span>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="flex items-center gap-2 mb-1">
                                    <TrendingDown className="w-5 h-5 text-secondary" />
                                    <span className="text-2xl font-bold text-secondary">
                                      {alt.savingsPercent}% off
                                    </span>
                                  </div>
                                  <p className="text-lg font-bold text-primary">₹{alt.medicine.price}</p>
                                  <p className="text-sm text-muted-foreground">
                                    Save ₹{alt.savingsAmount}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        No alternatives available
                      </p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Reviews</CardTitle>
                    <CardDescription>{medicineReviews.length} reviews</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {medicineReviews.length > 0 ? (
                      <div className="space-y-4">
                        {medicineReviews.map(review => (
                          <div key={review.id} className="border-b pb-4 last:border-0">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <p className="font-semibold">{review.userName}</p>
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${
                                        i < review.rating
                                          ? 'fill-amber-400 text-amber-400'
                                          : 'text-gray-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground">{review.date}</p>
                            </div>
                            <p className="text-sm">{review.comment}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        No reviews yet
                      </p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant={medicine.inStock ? "default" : "secondary"} className="mb-4">
                  {medicine.inStock ? 'In Stock' : 'Out of Stock'}
                </Badge>
                <Button className="w-full mb-2" disabled={!medicine.inStock}>
                  Add to Cart
                </Button>
                <Button variant="outline" className="w-full" onClick={() => navigate('/pharmacies')}>
                  <MapPin className="w-4 h-4 mr-2" />
                  Find Nearby Pharmacy
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Category</span>
                  <Badge>{medicine.category}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Manufacturer</span>
                  <span className="text-sm font-medium">{medicine.manufacturer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Reviews</span>
                  <span className="text-sm font-medium">{medicine.reviews}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Price Trend (Last 6 Months)</CardTitle>
                <CardDescription>Historical price changes</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={priceTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E3F2FD" />
                    <XAxis dataKey="month" stroke="#616161" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#616161" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#ffffff', 
                        border: '1px solid #BBDEFB',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#1E88E5" 
                      strokeWidth={2}
                      dot={{ fill: '#1E88E5', r: 4 }}
                      name="Price (₹)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Rating Breakdown</CardTitle>
                <CardDescription>Customer satisfaction levels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart 
                    data={ratingDistribution}
                    layout="vertical"
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E3F2FD" />
                    <XAxis type="number" stroke="#616161" style={{ fontSize: '12px' }} />
                    <YAxis type="category" dataKey="rating" stroke="#616161" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#ffffff', 
                        border: '1px solid #BBDEFB',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="count" fill="#00A86B" radius={[0, 8, 8, 0]} name="Reviews" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pharmacy Price Chart</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <RadarChart
                    data={pharmacyPriceChartData}
                  >
                    <PolarGrid stroke="#E3F2FD" />
                    <PolarAngleAxis dataKey="name" stroke="#616161" style={{ fontSize: '10px' }} />
                    <PolarRadiusAxis stroke="#616161" style={{ fontSize: '10px' }} />
                    <Radar name="Price" dataKey="price" stroke="#1E88E5" fill="#1E88E5" fillOpacity={0.6} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#ffffff', 
                        border: '1px solid #BBDEFB',
                        borderRadius: '8px'
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}