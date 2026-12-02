const strokeNames = {
    free: "Free",
    breast: "Breast",
    backstr: "Back",
    bfly: "Fly",
    medly: "IM",
    freebreast: "Free/Breast"
};

export class SwimSet {
    constructor (reps=1, distance=100, stroke="free", intMin=0, intSec=0,
        kick=false, drill=false, swim=false, pull=false, easy=false,
        sprint=false, brokenDist=0) {
        
        this.reps = reps;
        this.distance = distance;
        this.stroke = stroke;
        this.intMin = intMin;
        this.intSec = intSec;
        this.kick = kick;
        this.drill = drill;
        this.swim = swim;
        this.pull = pull;
        this.easy = easy;
        this.sprint = sprint;
        this.brokenDist = brokenDist;
    }

    textify()
    {
        let writeup = `${this.reps} x ${this.distance} ${strokeNames[this.stroke]}`;

        let type = [
            this.kick ? "k" : "",
            this.drill ? "d" : "",
            this.swim ? "s" : "",
            this.pull ? "p" : ""
        ].filter(Boolean).join("/");

        let speed = [
            this.easy ? "ez" : "",
            this.sprint ? "f" : ""
        ].filter(Boolean).join("/")

        if (type) writeup += ", " + type
        if (speed) writeup += ", " + speed

        if (this.brokenDist > 0){
            writeup += `, /\u2060/\u2060${this.brokenDist}`
        }

        const minutes = this.intMin.toString()
        const seconds = this.intSec.toString().padStart(2, "0");
        const interval = `${minutes}:${seconds}`;

        if (interval != "0:00"){
            writeup += `, \u23F1\u2060${interval}`;
        }

        return writeup;
    }
}
