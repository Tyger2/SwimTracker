export class Workout {
    constructor() {
        this.id = Date.now() + "-" + Math.random().toString(36).slice(2);
        this.date = this.formatDate(new Date())
        this.sets = []
        this.durH = 0
        this.durM = 0
    }

    formatDate(dateIn) {
        const year = dateIn.getFullYear();
        const month = String(dateIn.getMonth() + 1).padStart(2, "0");
        const day = String(dateIn.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }
}