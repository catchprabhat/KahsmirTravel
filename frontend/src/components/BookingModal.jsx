import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const BookingModal = ({ isOpen, onClose, packageTitle }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappUrl = 'https://api.whatsapp.com/send?phone=918017019455';
    const message = `Hi, I want to book this package: ${packageTitle}\n\nName: ${formData.name}\nEmail: ${formData.email}\nContact: ${formData.contact}`;
    const redirectUrl = `${whatsappUrl}&text=${encodeURIComponent(message)}`;
    setFormData({ name: '', email: '', contact: '' });
    onClose();
    window.location.assign(redirectUrl);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="booking-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif text-slate-900">Book Your Trip</DialogTitle>
          <DialogDescription className="text-slate-600">
            {packageTitle}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="name" className="text-slate-700">Full Name *</Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="mt-1"
              data-testid="booking-name-input"
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-slate-700">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="mt-1"
              data-testid="booking-email-input"
            />
          </div>

          <div>
            <Label htmlFor="contact" className="text-slate-700">Contact Number *</Label>
            <Input
              id="contact"
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              required
              className="mt-1"
              data-testid="booking-contact-input"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1 bg-blue-600 text-white hover:bg-blue-700 font-bold"
              data-testid="booking-submit-button"
            >
              Submit Request
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              data-testid="booking-cancel-button"
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
