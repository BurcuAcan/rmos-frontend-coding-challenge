import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          RMOS Dashboard'a hoş geldiniz
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Blacklist Yönetimi</CardTitle>
            <CardDescription>
              Kara liste kayıtlarını görüntüleyin ve yönetin
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a
              href="/dashboard/blacklist"
              className="text-sm font-medium text-primary hover:underline"
            >
              Blacklist'e Git →
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Forecast Analizi</CardTitle>
            <CardDescription>
              Tahmin raporlarını görüntüleyin ve analiz edin
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a
              href="/dashboard/forecast"
              className="text-sm font-medium text-primary hover:underline"
            >
              Forecast'a Git →
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hoş Geldiniz</CardTitle>
            <CardDescription>
              Sistem hazır ve kullanıma açık
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Sol menüden istediğiniz sayfaya erişebilirsiniz
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
