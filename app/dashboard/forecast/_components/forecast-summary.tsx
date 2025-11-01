'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ForecastDataItem } from '@/types/forecast.types';

interface ForecastSummaryProps {
    data: ForecastDataItem[];
}

export function ForecastSummary({ data }: ForecastSummaryProps) {
    if (data.length === 0) return null;
    console.log('Forecast Summary Data:', data);
    const totals = data.reduce(
        (acc, item) => {
            console.log('Forecast Summary Data:', item);
            const mevcut = Number(item['Mevcut']) || 0;
            const oda = Number(item['Oda']) || 0;

            const pax = Number(item['Pax']) || 0;

            const yetiskin = Number(item['Yetişkin']) || 0;
            const cocuk = Number(item['Çocuk']) || 0;
            const free = Number(item['Free']) || 0;

            const forecastGelir = Number(item['Forecast Gelir']) || 0;
            const packageTutar = Number(item['Package Tutar']) || 0;
            const brutTutar = Number(item['Brut Tutar']) || 0;

            return {
                mevcut: acc.mevcut + mevcut,
                oda: acc.oda + oda,
                pax: acc.pax + pax,
                yetiskin: acc.yetiskin + yetiskin,
                cocuk: acc.cocuk + cocuk,
                free: acc.free + free,
                forecastGelir: acc.forecastGelir + forecastGelir,
                packageTutar: acc.packageTutar + packageTutar,
                brutTutar: acc.brutTutar + brutTutar,
            };
        },
        {
            mevcut: 0,
            oda: 0,
            pax: 0,
            yetiskin: 0,
            cocuk: 0,
            free: 0,
            forecastGelir: 0,
            packageTutar: 0,
            brutTutar: 0,
        }
    );

    const toplamKisi = totals.yetiskin + totals.cocuk + totals.free;
    const toplamYetiskinCocuk = totals.yetiskin + totals.cocuk;

    const odaDoluluk = totals.mevcut > 0 ? (totals.oda / totals.mevcut) * 100 : 0;
    const yatakDoluluk = totals.mevcut > 0 ? (totals.pax / totals.mevcut) * 100 : 0;

    const tahminiGelir = totals.packageTutar;
    const ortalamaOda = totals.oda > 0 ? tahminiGelir / totals.oda : 0;
    const ortalamaPaxChd2 = (totals.yetiskin + totals.cocuk / 2) > 0
        ? tahminiGelir / (totals.yetiskin + totals.cocuk / 2)
        : 0;
    const ortalamaPaxP = totals.pax > 0 ? tahminiGelir / totals.pax : 0;

    const packageGerceklesen = totals.packageTutar;

    const kdvOrani = 1.20;
    const packageKdvsiz = packageGerceklesen / kdvOrani;
    const ortalamaOdaKdvsiz = totals.oda > 0 ? packageKdvsiz / totals.oda : 0;
    const ortalamaPaxChd2Kdvsiz = (totals.yetiskin + totals.cocuk / 2) > 0
        ? packageKdvsiz / (totals.yetiskin + totals.cocuk / 2)
        : 0;
    const ortalamaPaxYetCocKdvsiz = toplamYetiskinCocuk > 0
        ? packageKdvsiz / toplamYetiskinCocuk
        : 0;
    const ortalamaPaxPKdvsiz = totals.pax > 0 ? packageKdvsiz / totals.pax : 0;

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('tr-TR', {
            style: 'currency',
            currency: 'TRY',
            minimumFractionDigits: 2,
        }).format(value);
    };

    const formatNumber = (value: number) => {
        return new Intl.NumberFormat('tr-TR').format(Math.round(value));
    };

    const formatPercent = (value: number) => {
        return `${value.toFixed(1)}%`;
    };

    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Oda Doluluk</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {formatNumber(totals.oda)} / {formatNumber(totals.mevcut)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {formatPercent(odaDoluluk)}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Yatak Doluluk</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {formatNumber(totals.pax)} / {formatNumber(totals.mevcut)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {formatPercent(yatakDoluluk)}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Kişi Sayıları</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Yetişkin:</span>
                                <span className="font-medium">{formatNumber(totals.yetiskin)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Çocuk:</span>
                                <span className="font-medium">{formatNumber(totals.cocuk)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Free:</span>
                                <span className="font-medium">{formatNumber(totals.free)}</span>
                            </div>
                            <div className="flex justify-between text-sm font-bold border-t pt-1">
                                <span>Toplam:</span>
                                <span>{formatNumber(toplamKisi)}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Gelir Özeti</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <div>
                                <p className="text-xs text-muted-foreground">Package Tutar</p>
                                <p className="text-lg font-bold">{formatCurrency(packageGerceklesen)}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Brüt Tutar</p>
                                <p className="text-lg font-bold">{formatCurrency(totals.brutTutar)}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold">Gelir Analizi (Package Tutar Bazlı)</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Package Tutar</p>
                            <p className="text-xl font-bold text-primary">{formatCurrency(tahminiGelir)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Ort. Oda</p>
                            <p className="text-xl font-bold">{formatCurrency(ortalamaOda)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Ort. Pax (CHD/2)</p>
                            <p className="text-xl font-bold">{formatCurrency(ortalamaPaxChd2)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Ort. Pax (P)</p>
                            <p className="text-xl font-bold">{formatCurrency(ortalamaPaxP)}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold">KDV&apos;siz (Package Bazlı - %20 KDV)</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Package (KDV&apos;siz)</p>
                            <p className="text-xl font-bold text-primary">{formatCurrency(packageKdvsiz)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Ort. Oda</p>
                            <p className="text-xl font-bold">{formatCurrency(ortalamaOdaKdvsiz)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Ort. Pax (CHD/2)</p>
                            <p className="text-xl font-bold">{formatCurrency(ortalamaPaxChd2Kdvsiz)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Ort. Pax (Yet+Çoc)</p>
                            <p className="text-xl font-bold">{formatCurrency(ortalamaPaxYetCocKdvsiz)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Ort. Pax (P)</p>
                            <p className="text-xl font-bold">{formatCurrency(ortalamaPaxPKdvsiz)}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
