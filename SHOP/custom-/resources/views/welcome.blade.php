<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <title>BPLKS CUSTOMS</title>
    <link rel="icon" type="image/png" href="{{ asset('assets/images/b-logo1.png') }}">
    <link href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js'])
    <tallstackui:style />
    <tallstackui:script />
    <script type="module" src="https://unpkg.com/@splinetool/viewer@1.10.77/build/spline-viewer.js"></script>
    @livewireStyles

    <!-- Optional 3D Perspective Style -->
    <style>
        .perspective-1000 {
        perspective: 1000px;
        }
        </style>
        
        
</head>
<body class="bg-[#0f172b]">
   @include('Homepage')
    
    @livewireScripts
</body>
</html>
