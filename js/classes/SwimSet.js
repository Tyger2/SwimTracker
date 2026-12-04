export class SwimSet {
    constructor (reps=1, distance=100, intMin=0, intSec=0,
        fly=false, back=false, breast=false, free=true, medly=false, choice=false,
        kick=false, drill=false, swim=false, pull=false, easy=false, normal=false,
        sprint=false, brokenDist=0, other="") {
        
        this.reps = reps;
        this.distance = distance;
        this.intMin = intMin;
        this.intSec = intSec;
        this.fly = fly;
        this.back = back;
        this.breast = breast;
        this.free = free;
        this.medly = medly;
        this.choice = choice;
        this.kick = kick;
        this.drill = drill;
        this.swim = swim;
        this.pull = pull;
        this.easy = easy;
        this.normal = normal;
        this.sprint = sprint;
        this.brokenDist = brokenDist;
        this.other = other;
    }

    textify()
    {
        let writeup = `${this.reps} x ${this.distance}`;

        if (this.brokenDist > 0){
            writeup += `/\u2060/\u2060${this.brokenDist}`
        };

        let stroke = [
            this.fly ? "Fly" : "",
            this.back ? "Back" : "",
            this.breast ? "Breast" : "",
            this.free ? "Free" : "",
            this.medly ? "IM" : "",
            this.choice ? "Choice" : ""
        ].filter(Boolean).join("/");

        let type = [
            this.kick ? "k" : "",
            this.drill ? "d" : "",
            this.swim ? "s" : "",
            this.pull ? "p" : ""
        ].filter(Boolean).join("/");

        let speed = [
            this.easy ? "ez" : "",
            this.normal ? "n" : "",
            this.sprint ? "f" : ""
        ].filter(Boolean).join("/");

        if (stroke) writeup += " " + stroke;
        if (type) writeup += ", " + type;
        if (speed) writeup += ", " + speed;

        if (this.other) writeup += ", " + this.other;

        const minutes = Number(this.intMin) || 0;
        const seconds = Number(this.intSec) || 0;
        let interval = "";

        if (minutes || seconds) interval = String(minutes) + ":" + String(seconds).padStart(2, "0");

        if(interval) writeup += `, \u23F1\u2060\u00A0${interval}`;

        return writeup;
    }
}
