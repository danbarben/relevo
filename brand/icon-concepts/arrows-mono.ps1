# Relevo app icon: two relay arrows, one colour (white on DS crimson #B0183D).
# Same geometry as arrows.js. Writes SVGs + every PNG size into ./mono/
param([string]$Out = "$PSScriptRoot/mono", [string]$BG = '#B0183D', [string]$FG = '#FFFFFF')
$cp = New-Object System.CodeDom.Compiler.CompilerParameters
[void]$cp.ReferencedAssemblies.Add('System.Drawing.dll')
Add-Type -CompilerParameters $cp -TypeDefinition @'
using System; using System.Drawing; using System.Drawing.Drawing2D; using System.Drawing.Imaging;
public static class Mark {
  const double C=512, R=216, W=120;
  static double Rad(double d){ return d*Math.PI/180; }
  static PointF P(double a){ return new PointF((float)(C+R*Math.Cos(Rad(a))),(float)(C+R*Math.Sin(Rad(a)))); }
  static void Arrow(Graphics g, Brush b, Pen arc, Pen join, double a0, double a1) {
    g.DrawArc(arc, (float)(C-R),(float)(C-R),(float)(2*R),(float)(2*R),(float)a0,(float)(a1-a0));
    var e=P(a1); double tx=-Math.Sin(Rad(a1)), ty=Math.Cos(Rad(a1)), nx=Math.Cos(Rad(a1)), ny=Math.Sin(Rad(a1));
    double half=124, len=132, bx=e.X-tx*8, by=e.Y-ty*8;
    var tri=new PointF[]{ new PointF((float)(bx+nx*half),(float)(by+ny*half)), new PointF((float)(bx+tx*len),(float)(by+ty*len)), new PointF((float)(bx-nx*half),(float)(by-ny*half)) };
    g.FillPolygon(b, tri); g.DrawPolygon(join, tri);
  }
  // shape: 0 = square full-bleed, 1 = rounded square (rx 230/1024, transparent corners), 2 = circle, 3 = transparent (foreground only)
  public static void Render(string path, int size, double scale, int shape, string bgHex, string fgHex) {
    var bmp=new Bitmap(size,size,PixelFormat.Format32bppArgb);
    using (var g=Graphics.FromImage(bmp)) {
      g.SmoothingMode=SmoothingMode.AntiAlias; g.PixelOffsetMode=PixelOffsetMode.HighQuality; g.Clear(Color.Transparent);
      var bg=ColorTranslator.FromHtml(bgHex); var fg=ColorTranslator.FromHtml(fgHex);
      float k=size/1024f;
      using (var bb=new SolidBrush(bg)) {
        if (shape==0) g.FillRectangle(bb,0,0,size,size);
        else if (shape==2) g.FillEllipse(bb,0,0,size,size);
        else if (shape==1) { float r=230*k*2; var p=new GraphicsPath();
          p.AddArc(0,0,r,r,180,90); p.AddArc(size-r,0,r,r,270,90); p.AddArc(size-r,size-r,r,r,0,90); p.AddArc(0,size-r,r,r,90,90); p.CloseFigure(); g.FillPath(bb,p); }
      }
      g.ScaleTransform(k,k); g.TranslateTransform(512,512); g.ScaleTransform((float)scale,(float)scale); g.TranslateTransform(-512,-512);
      using (var fb=new SolidBrush(fg)) using (var arc=new Pen(fg,(float)W){StartCap=LineCap.Round,EndCap=LineCap.Round})
      using (var join=new Pen(fg,24f){LineJoin=LineJoin.Round}) {
        Arrow(g,fb,arc,join,118,226); Arrow(g,fb,arc,join,298,406);
      }
    }
    bmp.Save(path, ImageFormat.Png); bmp.Dispose();
  }
}
'@
New-Item -ItemType Directory -Force "$Out/web","$Out/android" | Out-Null
# web: "any" icons rounded, maskable square with mark at .76, apple full-bleed square
[Mark]::Render("$Out/web/icon-512.png",512,1,1,$BG,$FG)
[Mark]::Render("$Out/web/icon-192.png",192,1,1,$BG,$FG)
[Mark]::Render("$Out/web/maskable-512.png",512,.76,0,$BG,$FG)
[Mark]::Render("$Out/web/apple-180.png",180,.86,0,$BG,$FG)
[Mark]::Render("$Out/icon-1024.png",1024,.86,0,$BG,$FG)
# android: legacy launcher, round launcher, adaptive foreground (transparent, safe zone)
$d=@{mdpi=48;hdpi=72;xhdpi=96;xxhdpi=144;xxxhdpi=192}
foreach($k in $d.Keys){ $n=$d[$k]; $dir="$Out/android/mipmap-$k"; New-Item -ItemType Directory -Force $dir | Out-Null
  [Mark]::Render("$dir/ic_launcher.png",$n,.86,1,$BG,$FG)
  [Mark]::Render("$dir/ic_launcher_round.png",$n,.8,2,$BG,$FG)
  [Mark]::Render("$dir/ic_launcher_foreground.png",[int]($n*108/48),.66,3,$BG,$FG) }
# Android 12+ splash icon: 960px transparent canvas, rounded tile 500px centred (inside the 640 circle mask)
Add-Type -AssemblyName System.Drawing
[Mark]::Render("$Out/android/splash-tile-500.png",500,1,1,$BG,$FG)
$tile=[System.Drawing.Image]::FromFile("$Out/android/splash-tile-500.png")
$sp=New-Object System.Drawing.Bitmap 960,960
$g=[System.Drawing.Graphics]::FromImage($sp); $g.Clear([System.Drawing.Color]::Transparent); $g.DrawImage($tile,230,230,500,500); $g.Dispose(); $tile.Dispose()
$sp.Save("$Out/android/splash_icon.png",[System.Drawing.Imaging.ImageFormat]::Png); $sp.Dispose()
Remove-Item "$Out/android/splash-tile-500.png"
# SVG twins (same paths as arrows.js)
$mark='<path d="M410.6 702.7A216 216 0 0 1 362.0 356.6" fill="none" stroke="#FFFFFF" stroke-width="120" stroke-linecap="round"/><path d="M270.1 273.0L451.2 270.5L442.3 451.4Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="24" stroke-linejoin="round"/><path d="M613.4 321.3A216 216 0 0 1 662.0 667.4" fill="none" stroke="#FFFFFF" stroke-width="120" stroke-linecap="round"/><path d="M753.9 751.0L572.8 753.5L581.7 572.6Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="24" stroke-linejoin="round"/>'
Set-Content -Encoding ascii "$Out/web/icon.svg" "<svg xmlns=`"http://www.w3.org/2000/svg`" viewBox=`"0 0 1024 1024`"><rect width=`"1024`" height=`"1024`" rx=`"230`" fill=`"$BG`"/>$mark</svg>"
Set-Content -Encoding ascii "$Out/relevo-mark.svg" "<svg xmlns=`"http://www.w3.org/2000/svg`" viewBox=`"0 0 1024 1024`"><rect width=`"1024`" height=`"1024`" rx=`"230`" fill=`"$BG`"/>$mark</svg>"
"ok"
