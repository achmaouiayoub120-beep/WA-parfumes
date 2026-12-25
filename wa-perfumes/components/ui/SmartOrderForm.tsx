'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, X } from 'lucide-react';
import { WHATSAPP_NUMBER, MAX_QUANTITY_PER_ITEM } from '@/lib/constants';
import { useAccessibleDialog } from '@/hooks/useAccessibleDialog';

interface SmartOrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    price: number;
    volume: string;
    currency?: string;
  };
}

const CITIES = [
  'Casablanca', 'Rabat', 'Marrakech', 'Tanger', 'Agadir',
  'Fès', 'Meknès', 'Oujda', 'Tétouan', 'El Jadida', 'Kenitra', 'Autre ville...'
];

export default function SmartOrderForm({ isOpen, onClose, product }: SmartOrderFormProps) {
  const [formData, setFormData] = useState({
    nomComplet: '',
    telephone: '',
    ville: CITIES[0],
    autreVille: '',
    adresse: '',
  });
  const [quantite, setQuantite] = useState(1);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hp, setHp] = useState('');
  const [renderedAt] = useState(() => Date.now());
  const [confirmed, setConfirmed] = useState<{ orderId: string; whatsappUrl: string } | null>(null);
  const dialogRef = useAccessibleDialog<HTMLDivElement>(isOpen, onClose);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.nomComplet.trim() || !formData.telephone.trim() || !formData.adresse.trim()) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const cleanPhone = formData.telephone.replace(/[\s\-\.]/g, '');
    const phoneRegex = /^(?:(?:\+?212)|0)[67]\d{8}$/;
    if (!phoneRegex.test(cleanPhone)) {
      setError('Numéro de téléphone marocain invalide (ex: 06 12 34 56 78 ou +212 6...)');
      return;
    }

    const villeFinale = formData.ville === 'Autre ville...' ? formData.autreVille.trim() : formData.ville;
    if (formData.ville === 'Autre ville...' && !formData.autreVille.trim()) {
      setError('Veuillez préciser votre ville.');
      return;
    }

    setIsSubmitting(true);

    if (!product.id || !product.volume) {
      setError('Produit ou contenance manquant : revenez à la fiche et réessayez.');
      return;
    }

    const orderPayload = {
      items: [
        {
          productId: product.id,
          volume: product.volume,
          quantity: quantite,
        }
      ],
      customer: {
        name: formData.nomComplet.trim(),
        phone: cleanPhone,
        city: villeFinale,
        address: formData.adresse.trim(),
      },
      hp,
      renderedAt,
    };

    const cur = product.currency || 'DH';
    let orderId: string;
    let calculatedTotal: number;
    let unitPrice: number;

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success || !data.orderData) {
        // Échec honnête : on ne continue pas vers WhatsApp avec un prix local non vérifié.
        setError(
          data?.error ||
            "Votre commande n'a pas pu être enregistrée. Réessayez ou contactez-nous sur WhatsApp.",
        );
        setIsSubmitting(false);
        return;
      }

      orderId = data.orderId;
      calculatedTotal = data.orderData.total;
      unitPrice = Number(data.orderData.unitPrice) || product.price;
    } catch {
      setError(
        "Votre commande n'a pas pu être enregistrée. Réessayez ou contactez-nous sur WhatsApp.",
      );
      setIsSubmitting(false);
      return;
    }

    // Construction du message WhatsApp soigné
    const lines = [
      'Bonjour WA PERFUMES,',
      '',
      'Je souhaite confirmer ma commande :',
      '',
      `🛍️ Produit : ${product.name} (${product.volume})`,
      `🔢 Quantité : ${quantite}`,
      `💰 Prix unitaire : ${unitPrice} ${cur}`,
      `💵 Total : ${calculatedTotal} ${cur}`,
      '',
      `👤 Nom : ${formData.nomComplet.trim()}`,
      `📞 Téléphone : ${cleanPhone}`,
      `📍 Ville : ${villeFinale}`,
      `🏠 Adresse : ${formData.adresse.trim()}`,
      '',
      `🏷️ N° commande : ${orderId}`,
      '',
      'Merci.'
    ];
    const message = lines.join('\n');

    // Lien explicite tapé par le client : compatible iOS Safari
    // (pas de window.open après un await, bloqué par les popup-blockers).
    setConfirmed({
      orderId,
      whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    });
    setIsSubmitting(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Finaliser la commande"
            tabIndex={-1}
            initial={{ opacity: 0, y: '100%', scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: '100%', scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-[101] max-w-[100vw] box-border outline-none md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg bg-[#fffdf8] border border-[rgba(168,124,52,0.3)] md:rounded-xl rounded-t-xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-[rgba(168,124,52,0.3)]">
              <h2 className="text-xl font-[family-name:var(--font-cormorant)] text-[var(--color-gold)]">Finaliser la Commande</h2>
              <button
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[var(--color-text-subtle)] hover:text-[#171310] transition-colors"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form body */}
            <div className="p-6 overflow-y-auto">
              {error && (
                <div role="alert" className="mb-6 p-3 bg-red-50 border border-red-300 text-red-900 text-sm rounded">
                  <p>{error}</p>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] underline underline-offset-4 font-medium"
                  >
                    Nous écrire directement sur WhatsApp
                  </a>
                </div>
              )}

              {confirmed && (
                <div role="status" className="mb-6 p-4 border border-[rgba(168,124,52,0.35)] rounded">
                  <p className="text-[#171310] font-medium mb-1">Commande {confirmed.orderId} enregistrée</p>
                  <p className="text-sm text-[var(--color-text-muted)] mb-4">
                    Dernière étape : ouvrez WhatsApp et envoyez le message pré-rempli pour confirmer.
                  </p>
                  <a
                    href={confirmed.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[52px] flex items-center justify-center bg-[#1da851] hover:bg-[#178a44] text-white font-semibold rounded-lg transition-colors"
                  >
                    Ouvrir WhatsApp et envoyer
                  </a>
                  <button
                    type="button"
                    onClick={() => { setConfirmed(null); onClose(); }}
                    className="w-full min-h-[44px] mt-2 text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] hover:text-[#171310] transition-colors"
                  >
                    Message envoyé — terminer
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot field (anti-spam, masqué pour les utilisateurs) */}
                <input
                  type="text"
                  name="website"
                  value={hp}
                  onChange={(e) => setHp(e.target.value)}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {/* Nom Complet */}
                <div className="space-y-1">
                  <label htmlFor="smart-nom" className="text-xs uppercase tracking-widest text-[var(--color-text-subtle)]">Nom Complet *</label>
                  <input
                    type="text"
                    id="smart-nom"
                    name="nomComplet"
                    required
                    value={formData.nomComplet}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-[rgba(168,124,52,0.3)] rounded-lg px-4 py-3 text-[#171310] focus:outline-none focus:border-[var(--color-gold)] transition-colors text-base"
                    placeholder="Votre nom"
                  />
                </div>

                {/* Telephone */}
                <div className="space-y-1">
                  <label htmlFor="smart-telephone" className="text-xs uppercase tracking-widest text-[var(--color-text-subtle)]">Téléphone *</label>
                  <input
                    type="tel"
                    inputMode="tel"
                    id="smart-telephone"
                    name="telephone"
                    required
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-[rgba(168,124,52,0.3)] rounded-lg px-4 py-3 text-[#171310] focus:outline-none focus:border-[var(--color-gold)] transition-colors text-base"
                    placeholder="06 XX XX XX XX"
                  />
                </div>

                {/* Ville */}
                <div className="space-y-1">
                  <label htmlFor="smart-ville" className="text-xs uppercase tracking-widest text-[var(--color-text-subtle)]">Ville *</label>
                  <div className="relative">
                    <select
                      id="smart-ville"
                    name="ville"
                      value={formData.ville}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-[rgba(168,124,52,0.3)] rounded-lg px-4 py-3 text-[#171310] appearance-none focus:outline-none focus:border-[var(--color-gold)] transition-colors text-base"
                    >
                      {CITIES.map(city => (
                        <option key={city} value={city} className="bg-[#fffdf8] text-[#171310]">{city}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {formData.ville === 'Autre ville...' && (
                  <div className="space-y-1">
                    <label htmlFor="smart-autre-ville" className="text-xs uppercase tracking-widest text-[var(--color-text-subtle)]">Précisez votre ville *</label>
                    <input
                      type="text"
                      id="smart-autre-ville"
                    name="autreVille"
                      required
                      value={formData.autreVille}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-[rgba(168,124,52,0.3)] rounded-lg px-4 py-3 text-[#171310] focus:outline-none focus:border-[var(--color-gold)] transition-colors text-base"
                      placeholder="Nom de la ville"
                    />
                  </div>
                )}

                {/* Adresse */}
                <div className="space-y-1">
                  <label htmlFor="smart-adresse" className="text-xs uppercase tracking-widest text-[var(--color-text-subtle)]">Adresse détaillée *</label>
                  <textarea
                    id="smart-adresse"
                    name="adresse"
                    required
                    rows={3}
                    value={formData.adresse}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-[rgba(168,124,52,0.3)] rounded-lg px-4 py-3 text-[#171310] focus:outline-none focus:border-[var(--color-gold)] transition-colors resize-none text-base"
                    placeholder="Quartier, rue, numéro..."
                  />
                </div>

                {/* Quantite stepper */}
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-[var(--color-text-subtle)] uppercase tracking-wider">Quantité</span>
                  <div className="flex items-center gap-4 bg-white/5 border border-[rgba(168,124,52,0.3)] rounded-lg px-2 py-1">
                    <button
                      type="button"
                      onClick={() => setQuantite(Math.max(1, quantite - 1))}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-[var(--color-gold)] transition-colors"
                      aria-label="Diminuer la quantité"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-6 text-center font-medium">{quantite}</span>
                    <button
                      type="button"
                      onClick={() => setQuantite(Math.min(MAX_QUANTITY_PER_ITEM, quantite + 1))}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-[var(--color-gold)] transition-colors"
                      aria-label="Augmenter la quantité"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-4 mt-4 border-t border-[rgba(168,124,52,0.3)]">
                  <button
                    type="submit"
                    disabled={isSubmitting || confirmed !== null}
                    className="w-full bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-black font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    Commander via WhatsApp — {product.price * quantite} {product.currency || 'DH'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
