import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { toast } from 'ngx-sonner';
import { EditContactComponent } from '../modal/edit-contact/edit-contact.component';
import { EditAddressComponent } from '../modal/edit-address/edit-address.component';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';


type PreferenceType = 'none' | 'email' | 'sms' | 'both';
type OrderStatus = 'IN_PROGRESS' | 'DONE';

export interface BillingAddress {
  line1: string;
  postalCity: string;
  country: string;
}

export interface ProfileUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  billingAddress: BillingAddress;
  preference: PreferenceType;
}

interface OrderHistoryItem {
  id: string;
  orderNumber: string;
  title: string;
  price: number;
  priceType: 'STANDARD' | 'WITH_OPTIONS' | 'PREMIUM';
  date: string;
  status: OrderStatus;
  occasion: string;
  recipient: string;
  deliveryDate?: string;
  deliveryInfo?: string;
  canDownloadVideo?: boolean;
  canViewInvoice?: boolean;
  videoUrl?: string;
}

type UserDedicationWithOrderNumber = {
  id: string;
  orderNumber?: string;
  price: 'STANDARD' | 'WITH_OPTIONS' | 'PREMIUM';
  createdAt: string;
  videoUrl?: string;
  type: string;
  to: string;
};

@Component({
  selector: 'app-profil',
  imports: [CommonModule, EditContactComponent, EditAddressComponent],
  templateUrl: './profil.component.html',
  styleUrl: './profil.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilComponent implements OnInit {
  private http = inject(HttpClient);

  readonly profilUrl = '/images/jpg/profilimg.png';

  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private toastrService = inject(ToastrService);
  

  readonly resetPasswordLoading = signal(false);
  readonly isEditCoordinatesModalOpen = signal(false);
  readonly isEditAddressModalOpen = signal(false);
  readonly preferenceLoading = signal(false);
  

  user = signal<ProfileUser>({
    id: '',
    fullName: '',
    email: '',
    phone: '',
    billingAddress: {
      line1: '',
      postalCity: '',
      country: '',
    },
    preference: 'none',
  });

  displayedOrdersCount = signal(3);
  orders = signal<OrderHistoryItem[]>([]);

  visibleOrders = () => this.orders().slice(0, this.displayedOrdersCount());

  async ngOnInit(): Promise<void> {
    const rawUser = localStorage.getItem('auth_user');

    if (!rawUser) {
      await this.router.navigate(['/login'], { replaceUrl: true });
      return;
    }

    try {
      const backendUser = JSON.parse(rawUser);

      this.user.set(this.mapBackendUserToProfileUser(backendUser));

      if (backendUser.id) {
        await this.loadUserDedications(backendUser.id);
      }
    } catch (e) {
      console.error('PROFILE INIT ERROR', e);
      this.authService.logout();
      await this.router.navigate(['/login'], { replaceUrl: true });
    }
  }

  private mapBackendUserToProfileUser(backendUser: any): ProfileUser {
    const fullName =
      backendUser.profile?.fullName ||
      backendUser.fullName ||
      backendUser.name ||
      [backendUser.profile?.firstName, backendUser.profile?.lastName]
        .filter(Boolean)
        .join(' ') ||
      [backendUser.givenName, backendUser.familyName]
        .filter(Boolean)
        .join(' ') ||
      '';

    return {
      id: backendUser.id ?? '',
      fullName,
      email: backendUser.email ?? '',
      phone: backendUser.profile?.phone ?? backendUser.phone ?? '',
      billingAddress: {
        line1:
          backendUser.profile?.address?.line1 ??
          backendUser.billingAddress?.line1 ??
          '',
        postalCity:
          backendUser.profile?.address?.postalCity ??
          backendUser.billingAddress?.postalCity ??
          '',
        country:
          backendUser.profile?.address?.country ??
          backendUser.billingAddress?.country ??
          '',
      },
      preference:
        backendUser.profile?.preference ??
        backendUser.preference ??
        'none',
    };
  }

  private async loadUserDedications(userId: string): Promise<void> {
    try {
      const dedications = await this.authService.getUserDedications(userId);
      console.log('USER DEDICATIONS', dedications);

      this.orders.set(
  (dedications as UserDedicationWithOrderNumber[]).map((dedication) => ({
    id: dedication.id,
    orderNumber: dedication.orderNumber ?? dedication.id,
    title: 'Ma Dedikee',

    price: this.mapDedicationPrice(dedication.price),
    priceType: dedication.price, // ✅ AJOUT ICI

    date: new Date(dedication.createdAt).toLocaleDateString('fr-FR'),
    status: dedication.videoUrl ? 'DONE' : 'IN_PROGRESS',
    occasion: this.mapDedicationTypeLabel(dedication.type),
    recipient: `💖 Pour “${dedication.to}”`,
    canDownloadVideo: !!dedication.videoUrl,
    canViewInvoice: true,
    videoUrl: dedication.videoUrl,
  }))
);
    } catch (e) {
      console.error('LOAD USER DEDICATIONS ERROR', e);
      this.orders.set([]);
    }
  }

  private mapDedicationPrice(price: 'STANDARD' | 'WITH_OPTIONS' | 'PREMIUM'): number {
    switch (price) {
      case 'STANDARD':
        return 30;
      case 'WITH_OPTIONS':
        return 50;
      case 'PREMIUM':
        return 90;
      default:
        return 0;
    }
  }

  private mapDedicationTypeLabel(type: string): string {
    switch (type) {
      case 'BIRTHDAY':
        return '🥳 Souhaiter un anniversaire';
      case 'VALENTINE':
        return '💘 Saint-Valentin';
      case 'ENCOURAGEMENT':
        return '👏 Envoyer un encouragement';
      case 'GOOD_NEWS':
        return '🎉 Annoncer une bonne nouvelle';
      case 'ADVICE':
        return '💡 Demander un conseil';
      case 'DEDIKEE':
        return '✨ Dedikee';
      default:
        return type;
    }
  }

  showMore(): void {
    this.displayedOrdersCount.update((count) => count + 3);
  }

  async setPreference(preference: PreferenceType): Promise<void> {
    const previousPreference = this.user().preference;

    this.preferenceLoading.set(true);
    this.user.update((u) => ({ ...u, preference }));

    try {
      const updatedUser = await this.authService.updateProfile(this.user().id, {
        preference,
      });

      this.user.set(this.mapBackendUserToProfileUser(updatedUser));
      localStorage.setItem('auth_user', JSON.stringify(updatedUser));
    } catch (e) {
      console.error('UPDATE PREFERENCE ERROR', e);
      this.user.update((u) => ({ ...u, preference: previousPreference }));
      this.toastrService.error(
        'COMPTE CRÉÉ AVEC SUCCÈS!',
        'Une erreur est survenue lors de la mise à jour des préférences.'
      );

     // toast.error("Une erreur est survenue lors de la mise à jour des préférences.");
    } finally {
      this.preferenceLoading.set(false);
    }
  }

  editCoordinates(): void {
    this.isEditCoordinatesModalOpen.set(true);
  }

  closeEditCoordinatesModal(): void {
    this.isEditCoordinatesModalOpen.set(false);
  }

  onCoordinatesSaved(updatedUser: any): void {
    this.user.set(this.mapBackendUserToProfileUser(updatedUser));
    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
    localStorage.setItem('email', updatedUser.email ?? '');
    this.isEditCoordinatesModalOpen.set(false);
  }

  editBillingAddress(): void {
    this.isEditAddressModalOpen.set(true);
  }

  closeEditAddressModal(): void {
    this.isEditAddressModalOpen.set(false);
  }

  onBillingAddressSaved(updatedUser: any): void {
    this.user.set(this.mapBackendUserToProfileUser(updatedUser));
    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
    localStorage.setItem('email', updatedUser.email ?? '');
    this.isEditAddressModalOpen.set(false);
  }

  async editPassword(): Promise<void> {
    const email = this.user().email?.trim();

    if (!email) {
      this.toastrService.warning(
        '',
        'Aucune adresse email n\'est associée à ce compte.'
      );

      //toast.warning("Aucune adresse email n'est associée à ce compte.");
      return;
    }

    this.resetPasswordLoading.set(true);

    try {
      await this.authService.forgotPassword({ email });
      this.toastrService.success(
        '',
        'Si un compte existe, un email de réinitialisation a été envoyé.'
      );

     // toast.success("Si un compte existe, un email de réinitialisation a été envoyé.");
    } catch (e) {
      console.error('FORGOT PASSWORD ERROR', e);
      this.toastrService.error(
        '',
        'Une erreur est survenue. Réessaie plus tard.'
      );

     // toast.error("Une erreur est survenue. Réessaie plus tard.");
    } finally {
      this.resetPasswordLoading.set(false);
    }
  }

  // viewInvoice(order: OrderHistoryItem): void {
  //   console.log('Voir facture', order);
  // }

 async viewInvoice(order: OrderHistoryItem): Promise<void> {
  try {
    const pdfBytes = await this.generateInvoicePdf(order);

    const safeBytes = new Uint8Array(pdfBytes);

    const blob = new Blob([safeBytes], {
      type: 'application/pdf',
    });

    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');

    setTimeout(() => URL.revokeObjectURL(url), 10000);
  } catch (e) {
    console.error('GENERATE INVOICE ERROR', e);
    toast.error("Impossible de générer la facture.");
  }
}

private async generateInvoicePdf(order: OrderHistoryItem): Promise<Uint8Array> {
  const templateBytes = await this.http
    .get('/images/pdf/Template_Facture.pdf', {
      responseType: 'arraybuffer',
    })
    .toPromise();

  if (!templateBytes) {
    throw new Error('Template PDF introuvable');
  }

  const pdfDoc = await PDFDocument.load(templateBytes);
  const page = pdfDoc.getPages()[0];

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const user = this.user();
  const pageHeight = page.getHeight();

  const drawText = (
    text: string,
    x: number,
    yFromTop: number,
    options?: {
      size?: number;
      bold?: boolean;
    }
  ) => {
    const safeText = this.sanitizePdfText(text);

    page.drawText(safeText, {
      x,
      y: pageHeight - yFromTop,
      size: options?.size ?? 16,
      font: options?.bold ? fontBold : fontRegular,
      color: rgb(0.18, 0.18, 0.18),
    });
  };

  const invoiceNumber = this.buildInvoiceNumber(order);
  const issueDate = order.date;
  const paymentMethod = 'CB';

  const quantity = 1;
  const unitHt = this.toHt(order.price);
  const vat = this.toVat(order.price);
  const totalHt = unitHt;
  const totalVat = vat;
  const totalTtc = order.price;

  const articleLabel = this.buildArticleLabel(order);

  // Numéro facture
  drawText(invoiceNumber, 63, 84, { size: 26, bold: true });

  // Bloc informations commande
  drawText(order.orderNumber, 930, 293, { size: 16 });
  drawText(order.orderNumber, 930, 324, { size: 16 });
  drawText(issueDate, 930, 350, { size: 16 });
  drawText(paymentMethod, 970, 380, { size: 16 });

  // Adresse de facturation
  drawText(user.fullName || '-', 65, 294, { size: 16, bold: true });
  this.drawMultilineText(
    page,
    fontRegular,
    user.billingAddress.line1 || '-',
    65,
    320,
    pageHeight,
    16,
    16,
    240
  );
  this.drawMultilineText(
    page,
    fontRegular,
    user.billingAddress.postalCity || '-',
    65,
    345,
    pageHeight,
    16,
    16,
    240
  );
  this.drawMultilineText(
    page,
    fontRegular,
    user.billingAddress.country || '-',
    65,
    365,
    pageHeight,
    16,
    16,
    240
  );

  // Adresse de livraison
  drawText(user.fullName || '-', 417, 295, { size: 16, bold: true });
  drawText('(Téléchargement)', 417, 318, { size: 14 });
  this.drawMultilineText(
    page,
    fontRegular,
    user.billingAddress.line1 || '-',
    417,
    365,
    pageHeight,
    16,
    16,
    240
  );
  this.drawMultilineText(
    page,
    fontRegular,
    user.billingAddress.postalCity || '-',
    417,
    388,
    pageHeight,
    16,
    16,
    240
  );
  this.drawMultilineText(
    page,
    fontRegular,
    user.billingAddress.country || '-',
    417,
    410,
    pageHeight,
    16,
    16,
    240
  );

  // Ligne article unique
  const y = 605;

  drawText('DEDIKEE', 100, y, { size: 16, bold: true });
  drawText(articleLabel, 200, y, { size: 16 });
  drawText(String(quantity), 665, y, { size: 16 });
  drawText(this.formatPrice(unitHt), 760, y, { size: 16 });
  drawText(this.formatPrice(vat), 900, y, { size: 16 });
  drawText(this.formatPrice(totalTtc), 1035, y, { size: 16, bold: true });

  // Totaux
  drawText(this.formatPrice(totalHt), 1037, 697, { size: 14 });
  drawText(this.formatPrice(totalVat), 1037, 740, { size: 14 });
  drawText(this.formatPrice(totalTtc), 1010, 815, { size: 20, bold: true });

  return await pdfDoc.save();
}
private sanitizePdfText(value: string | undefined | null): string {
  if (!value) return '';

  return value
    // enlève les emojis et pictogrammes fréquents
    .replace(/[\p{Extended_Pictographic}]/gu, '')
    // enlève les variations selectors
    .replace(/[\uFE0F]/g, '')
    // remplace les guillemets typographiques
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    // remplace les tirets typographiques
    .replace(/[–—]/g, '-')
    // nettoie les espaces
    .replace(/\s+/g, ' ')
    .trim();
}

private drawMultilineText(
  page: any,
  font: any,
  text: string,
  x: number,
  yFromTop: number,
  pageHeight: number,
  size = 16,
  lineHeight = 16,
  maxWidth = 260
): void {
  const safeText = this.sanitizePdfText(text);
  const lines = this.wrapText(safeText, maxWidth, font, size);

  lines.forEach((line, index) => {
    page.drawText(line, {
      x,
      y: pageHeight - (yFromTop + index * lineHeight),
      size,
      font,
      color: rgb(0.18, 0.18, 0.18),
    });
  });
}
private wrapText(text: string, maxWidth: number, font: any, size: number): string[] {
  if (!text) return [''];

  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const testLine = current ? `${current} ${word}` : word;
    const width = font.widthOfTextAtSize(testLine, size);

    if (width <= maxWidth) {
      current = testLine;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }

  if (current) lines.push(current);

  return lines;
}

private buildInvoiceNumber(order: OrderHistoryItem): string {
  const cleanOrderNumber = (order.orderNumber || order.id || '0000').replace(/\s+/g, '');
  const year = new Date().getFullYear();
  return `FA-${year}-${cleanOrderNumber}`;
}
private buildArticleLabel(order: OrderHistoryItem): string {
  const isPersonalized =
    order.priceType === 'WITH_OPTIONS' ||
    order.priceType === 'PREMIUM';

  // 👉 vide si STANDARD
  const suffix = isPersonalized ? ' - Personnalisée' : '';

  // Nettoyer recipient → extraire le nom
  let recipient = 'moi';

  if (order.recipient) {
    const cleaned = order.recipient
      .replace(/[\p{Extended_Pictographic}]/gu, '')
      .replace(/Pour/i, '')
      .replace(/["“”]/g, '')
      .trim();

    if (cleaned) {
      recipient = cleaned;
    }
  }

  return this.sanitizePdfText(
    `Pour ${recipient} - ${order.occasion}${suffix}`
  );
}

private toHt(ttc: number): number {
  return +(ttc / 1.2).toFixed(2);
}

private toVat(ttc: number): number {
  return +(ttc - this.toHt(ttc)).toFixed(2);
}

private formatPrice(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value) + '€';
}

private formatInvoiceDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-FR').format(date);
}

  downloadVideo(order: OrderHistoryItem): void {
    this.router.navigate(['/ma-dedikee', order.id, 'telechargement']);
  }

  async logout(): Promise<void> {
    this.authService.logout();
    this.toastrService.success(
        'Déconnexion réussie!',
        ''
      );

    //toast.success('Déconnexion réussie');
    await this.router.navigate(['/login'], { replaceUrl: true });
  }
}