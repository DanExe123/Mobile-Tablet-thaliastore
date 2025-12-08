<x-app-layout>
    <x-card header="Welcome to the TallStackUI Starter Kit">
        <x-password generator :rules="['min:5', 'symbols:!@']" />

        <x-button x-on:click="$slideOpen('slide-id')">
            Open
        </x-button>
        
        <x-slide id="slide-id" x-on:open="$focusOn('email')" left> {{-- [tl! highlight] --}}
            <form>
                <x-input label="Email" 
                         data-focus="email" {{-- [tl! highlight] --}}
                         hint="Insert your best email address" />       
            </form>
        </x-slide>
        
    
    </x-card>
</x-app-layout>
