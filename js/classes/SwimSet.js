const strokeNames = {
    free: "Free",
    breast: "Breast",
    backstr: "Back",
    bfly: "Fly",
    medly: "Medly",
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

        const minutes = this.intMin.toString()
        const seconds = this.intSec.toString().padStart(2, "0");
        const interval = `${minutes}:${seconds}`;

        if (interval != "0:00"){
            writeup += ` on the ${interval}`;
        }

        return writeup;
    }
}
