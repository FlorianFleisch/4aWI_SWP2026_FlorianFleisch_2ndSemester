import { Component, signal } from '@angular/core';

@Component({
    selector: 'app-clicker',
    templateUrl: './clicker.html',
    styleUrl: './clicker.css',
})
export class Clicker {
    count = signal(0);

    click() {
        this.count.update((c) => c + 1);
    }

    reset() {
        this.count.set(0);
    }
}
