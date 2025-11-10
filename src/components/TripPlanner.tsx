import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Users, Plus, X, Check, ChevronRight, GripVertical, Send, MessageCircle, Share2, Download, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Separator } from './ui/separator';
import { templeData } from './templeData';
import { hiddenGems } from './hiddenGemsData';
import { useAuth } from './AuthContext';
import { useLanguage } from './LanguageContext';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TripLocation {
  id: string;
  name: string;
  location: string;
  type: 'temple' | 'hidden-gem';
  image?: string;
  date?: string;
  notes?: string;
  order: number;
}

interface TripComment {
  id: string;
  user: string;
  text: string;
  timestamp: Date;
}

interface TripPlan {
  id: string;
  name: string;
  locations: TripLocation[];
  collaborators: string[];
  comments: TripComment[];
  createdBy: string;
  createdAt: Date;
}

export function TripPlanner() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [tripName, setTripName] = useState('');
  const [selectedLocations, setSelectedLocations] = useState<TripLocation[]>([]);
  const [collaboratorEmail, setCollaboratorEmail] = useState('');
  const [collaborators, setCollaborators] = useState<string[]>([]);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<TripComment[]>([]);
  const [showInviteDialog, setShowInviteDialog] = useState(false);
  const [draggedItem, setDraggedItem] = useState<number | null>(null);
  const { user, isAuthenticated } = useAuth();
  const { t } = useLanguage();

  // Combine all available locations
  const allLocations = [
    ...templeData.map(temple => ({
      id: `temple-${temple.id}`,
      name: temple.name,
      location: temple.location,
      type: 'temple' as const,
      image: temple.image,
    })),
    ...hiddenGems.map((gem, index) => ({
      id: `gem-${index}`,
      name: gem.name,
      location: gem.location,
      type: 'hidden-gem' as const,
      image: gem.image,
    })),
  ];

  const toggleLocation = (location: typeof allLocations[0]) => {
    const exists = selectedLocations.find(loc => loc.id === location.id);
    if (exists) {
      setSelectedLocations(selectedLocations.filter(loc => loc.id !== location.id));
    } else {
      const newLocations = [
        ...selectedLocations,
        { ...location, order: selectedLocations.length, date: '', notes: '' },
      ];
      setSelectedLocations(newLocations);
      
      // Auto-advance to step 2 if trip name is filled and at least one location is selected
      if (tripName.trim() !== '' && newLocations.length >= 1) {
        setTimeout(() => setStep(2), 300); // Small delay for better UX
      }
    }
  };

  const updateLocationDate = (id: string, date: string) => {
    setSelectedLocations(selectedLocations.map(loc =>
      loc.id === id ? { ...loc, date } : loc
    ));
  };

  const updateLocationNotes = (id: string, notes: string) => {
    setSelectedLocations(selectedLocations.map(loc =>
      loc.id === id ? { ...loc, notes } : loc
    ));
  };

  const removeLocation = (id: string) => {
    setSelectedLocations(selectedLocations.filter(loc => loc.id !== id));
  };

  const handleDragStart = (index: number) => {
    setDraggedItem(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;

    const items = [...selectedLocations];
    const draggedItemContent = items[draggedItem];
    items.splice(draggedItem, 1);
    items.splice(index, 0, draggedItemContent);
    
    setSelectedLocations(items.map((item, idx) => ({ ...item, order: idx })));
    setDraggedItem(index);
  };

  const addCollaborator = () => {
    if (!collaboratorEmail.trim()) return;
    if (collaborators.includes(collaboratorEmail)) {
      toast.error('Already invited');
      return;
    }
    setCollaborators([...collaborators, collaboratorEmail]);
    setCollaboratorEmail('');
    toast.success(`Invited ${collaboratorEmail}`);
  };

  const removeCollaborator = (email: string) => {
    setCollaborators(collaborators.filter(c => c !== email));
  };

  const addComment = () => {
    if (!commentText.trim()) return;
    const newComment: TripComment = {
      id: Date.now().toString(),
      user: user?.name || 'Guest',
      text: commentText,
      timestamp: new Date(),
    };
    setComments([...comments, newComment]);
    setCommentText('');
  };

  const handleShareTrip = () => {
    const shareUrl = `${window.location.origin}?trip=${Date.now()}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success('Trip link copied to clipboard!');
  };

  const handleDownloadItinerary = () => {
    const itinerary = `
Trip: ${tripName || 'My Heritage Trip'}
Created by: ${user?.name || 'Guest'}

Itinerary:
${selectedLocations.map((loc, idx) => 
  `${idx + 1}. ${loc.name} - ${loc.location}${loc.date ? `\n   Date: ${loc.date}` : ''}${loc.notes ? `\n   Notes: ${loc.notes}` : ''}`
).join('\n\n')}

Collaborators:
${collaborators.join('\n')}
    `.trim();
    
    const blob = new Blob([itinerary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tripName || 'trip'}-itinerary.txt`;
    a.click();
    toast.success('Itinerary downloaded!');
  };

  const canProceedToStep2 = selectedLocations.length > 0 && tripName.trim() !== '';
  const canProceedToStep3 = selectedLocations.every(loc => loc.date);

  const steps = [
    { number: 1, title: 'Select Places', icon: MapPin },
    { number: 2, title: 'Plan Itinerary', icon: Calendar },
    { number: 3, title: 'Invite Friends', icon: Users },
  ];

  if (!isAuthenticated) {
    return (
      <section id="trip-planner" className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-6xl mb-6">🗺️</div>
            <h2 className="text-4xl font-bold mb-4">Trip Planner</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Please log in to create and share your heritage trip plans
            </p>
            <Button size="lg" onClick={() => window.location.hash = '#'}>
              Log In to Continue
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="trip-planner" className="py-20 bg-gradient-to-b from-background via-secondary/20 to-background">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Plan Your Journey</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">Heritage Trip Planner</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create your perfect temple and heritage exploration journey. Select locations, plan dates, and invite friends to join.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-between">
            {steps.map((s, idx) => (
              <div key={s.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                      step >= s.number
                        ? 'bg-accent border-accent text-white'
                        : 'bg-background border-border text-muted-foreground'
                    }`}
                  >
                    {step > s.number ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <s.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span className="text-xs mt-2 font-medium hidden sm:block">{s.title}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${step > s.number ? 'bg-accent' : 'bg-border'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step 1: Select Places */}
            {step === 1 && (
              <div className="max-w-6xl mx-auto space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Trip Name *</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Give your trip a memorable name
                    </p>
                  </CardHeader>
                  <CardContent>
                    <Input
                      placeholder="e.g., South India Temple Tour"
                      value={tripName}
                      onChange={(e) => setTripName(e.target.value)}
                      className={`text-lg ${tripName.trim() === '' ? 'border-destructive/50' : 'border-accent'}`}
                      autoFocus
                    />
                    {tripName.trim() === '' && (
                      <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                        <span>⚠️</span> Trip name is required to continue
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Select Locations</CardTitle>
                      <Badge variant="secondary">
                        {selectedLocations.length} selected
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {allLocations.map((location) => {
                        const isSelected = selectedLocations.some(loc => loc.id === location.id);
                        return (
                          <motion.div
                            key={location.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Card
                              className={`cursor-pointer transition-all ${
                                isSelected
                                  ? 'ring-2 ring-accent bg-accent/5'
                                  : 'hover:bg-muted'
                              }`}
                              onClick={() => toggleLocation(location)}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-start gap-3">
                                  <div
                                    className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                      isSelected
                                        ? 'bg-accent border-accent'
                                        : 'border-border'
                                    }`}
                                  >
                                    {isSelected && <Check className="w-3 h-3 text-white" />}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-sm mb-1 truncate">
                                      {location.name}
                                    </h4>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                      <MapPin className="w-3 h-3" />
                                      {location.location}
                                    </p>
                                    <Badge variant="secondary" className="mt-2 text-xs">
                                      {location.type === 'temple' ? '🛕 Temple' : '💎 Hidden Gem'}
                                    </Badge>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </motion.div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end">
                  <Button
                    size="lg"
                    onClick={() => setStep(2)}
                    disabled={!canProceedToStep2}
                    className="gap-2"
                  >
                    Continue to Planning
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Plan Itinerary */}
            {step === 2 && (
              <div className="max-w-4xl mx-auto space-y-8">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Your Itinerary - {tripName}</CardTitle>
                      <Badge variant="secondary">{selectedLocations.length} stops</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Drag to reorder, add dates and notes for each location
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedLocations.length === 0 ? (
                      <div className="text-center py-12">
                        <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">No locations selected</p>
                      </div>
                    ) : (
                      selectedLocations.map((location, index) => (
                        <motion.div
                          key={location.id}
                          layout
                          draggable
                          onDragStart={() => handleDragStart(index)}
                          onDragOver={(e) => handleDragOver(e, index)}
                          className="group"
                        >
                          <Card className="hover:shadow-md transition-shadow">
                            <CardContent className="p-4">
                              <div className="flex items-start gap-4">
                                <div className="flex items-center gap-2">
                                  <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
                                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                                    {index + 1}
                                  </div>
                                </div>
                                
                                <div className="flex-1 space-y-3">
                                  <div className="flex items-start justify-between">
                                    <div>
                                      <h4 className="font-semibold">{location.name}</h4>
                                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                        <MapPin className="w-3 h-3" />
                                        {location.location}
                                      </p>
                                    </div>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => removeLocation(location.id)}
                                      className="opacity-0 group-hover:opacity-100"
                                    >
                                      <X className="w-4 h-4" />
                                    </Button>
                                  </div>

                                  <div className="grid sm:grid-cols-2 gap-3">
                                    <div>
                                      <Label htmlFor={`date-${location.id}`} className="text-xs">
                                        Visit Date *
                                      </Label>
                                      <Input
                                        id={`date-${location.id}`}
                                        type="date"
                                        value={location.date}
                                        onChange={(e) => updateLocationDate(location.id, e.target.value)}
                                        className="mt-1"
                                      />
                                    </div>
                                    <div className="sm:col-span-2">
                                      <Label htmlFor={`notes-${location.id}`} className="text-xs">
                                        Notes (optional)
                                      </Label>
                                      <Input
                                        id={`notes-${location.id}`}
                                        placeholder="e.g., Best time to visit, special events..."
                                        value={location.notes}
                                        onChange={(e) => updateLocationNotes(location.id, e.target.value)}
                                        className="mt-1"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))
                    )}
                  </CardContent>
                </Card>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => setStep(3)}
                    disabled={!canProceedToStep3}
                    className="gap-2"
                  >
                    Continue to Collaboration
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Invite Friends */}
            {step === 3 && (
              <div className="max-w-4xl mx-auto space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Trip Summary - {tripName}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-secondary/50 rounded-lg p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Locations</p>
                          <p className="text-2xl font-bold text-foreground">{selectedLocations.length}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Duration</p>
                          <p className="text-2xl font-bold text-foreground">
                            {selectedLocations.filter(l => l.date).length} days
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Collaborators</p>
                          <p className="text-2xl font-bold text-foreground">{collaborators.length}</p>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex gap-2 flex-wrap">
                        <Button variant="outline" size="sm" onClick={handleShareTrip} className="gap-2">
                          <Share2 className="w-4 h-4" />
                          Share Trip
                        </Button>
                        <Button variant="outline" size="sm" onClick={handleDownloadItinerary} className="gap-2">
                          <Download className="w-4 h-4" />
                          Download Itinerary
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Invite Collaborators</CardTitle>
                      <Button variant="outline" size="sm" onClick={() => setShowInviteDialog(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Invite Friend
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {collaborators.length === 0 ? (
                      <div className="text-center py-8">
                        <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                        <p className="text-muted-foreground mb-4">No collaborators yet</p>
                        <Button onClick={() => setShowInviteDialog(true)}>
                          Invite Your First Friend
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {collaborators.map((email) => (
                          <div
                            key={email}
                            className="flex items-center justify-between p-3 bg-muted rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                                  {email.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-sm">{email}</p>
                                <p className="text-xs text-muted-foreground">Can edit & comment</p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeCollaborator(email)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Comments & Discussion</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {comments.map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-accent text-white text-xs">
                              {comment.user.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="bg-muted rounded-lg p-3">
                              <p className="font-medium text-sm">{comment.user}</p>
                              <p className="text-sm mt-1">{comment.text}</p>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {comment.timestamp.toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                      
                      {comments.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                          <p>No comments yet. Start the conversation!</p>
                        </div>
                      )}
                      
                      <div className="flex gap-2 pt-4 border-t">
                        <Input
                          placeholder="Add a comment..."
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && addComment()}
                        />
                        <Button onClick={addComment} className="gap-2">
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button size="lg" className="gap-2" onClick={() => {
                    toast.success('Trip plan saved successfully!');
                    // Reset or navigate
                  }}>
                    Save Trip Plan
                    <Check className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Invite Dialog */}
      <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite Friend to Trip</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="invite-email">Email Address</Label>
              <Input
                id="invite-email"
                type="email"
                placeholder="friend@example.com"
                value={collaboratorEmail}
                onChange={(e) => setCollaboratorEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addCollaborator()}
                className="mt-2"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowInviteDialog(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={() => {
                addCollaborator();
                setShowInviteDialog(false);
              }} className="flex-1 gap-2">
                <Send className="w-4 h-4" />
                Send Invite
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}