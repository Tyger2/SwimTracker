export class Workout {
    constructor() {
        this.id = crypto.randomUUID()
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const today = `${year}-${month}-${day}`;
        this.date = this.formatDate(new Date())
        this.sets = []
    }

    formatDate(dateIn) {
        const year = dateIn.getFullYear();
        const month = String(dateIn.getMonth() + 1).padStart(2, "0");
        const day = String(dateIn.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }
}