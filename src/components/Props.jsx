// const Introduction=props=><h1>My name is {props.name}</h1>
const Introduction = ({ name }) => <h1>My name is {name}</h1>
// destructure the props 
const MyHobby = ({ coding }) => <h1>My hobby is {coding}.</h1>
// passing the number 
const Fahrenheit = ({ celsius }) => {
    const fahrenheit = (celsius * 9) / 5 + 32;

    return (
        <p>
            {celsius} C is equal to {fahrenheit} F
        </p>
    )
}

const RandomNumber = ({ limit }) => {
    const randomNumber = Math.floor(Math.random() * limit);

    return (
        <h1>Random number is {randomNumber}</h1>
    )
}

// passing expression as props 
const BatteryStatus = ({ isLow }) => {
    return (
        <>
            {isLow ? "Low battery" : "Battery full"}
        </>
    )
}

const SpeedoMeter = ({ speedCheck, currentSpeed, maximumSpeed }) => {
    return (
        <>
            <p>currentSpeed:{currentSpeed}</p>
            <p>maximumSpeed:{maximumSpeed}</p>
            <p>{speedCheck ? "Slow Down" : "You are drivig safe"}</p>
        </>
    )
}

//boolean value

const ToggleButton = ({ isEnabled }) => (
    <button disabled={!isEnabled}>{isEnabled ? "Enabled" : "Disabled"}</button>
)

//passing object as props

const UserProfile = ({ user }) => {
    return (
        <>
            <h1>User name : {user.name}</h1>
            <h3>Email: {user.email}</h3>
        </>
    )
}

//children props

const Box = ({ children }) => {
    return (
        <>
            {children}
        </>
    )
}

const User = ({ minimum, maximumSpeed, currentPercentage }) => {
    return (
        <>
            {/* <h1>name:{admin1.name}</h1>
            <p>email:{admin1.email}</p>
            <p>{admin1.minimum}</p>
            <p>{admin1.email}</p> */}
            {/* <h1>{minimum}</h1>
            <h1>{maximumSpeed}</h1> */}
        </>
    )
}

// Main component     
const Props = () => {
    // passing props as expression 
    const currentPercentage = 100;
    const minimum = 20;

    const currentSpeed = 90;
    const maximumSpeed = 80;
    // spread props
    const admin = { name: "John Doe", email: "john@example.com" };

    const admin1 = { name: "John Doe", personalEmail: "john@example.com", workEmail: "john@official.com" };
    return (
        <>
            <h1>Hello</h1>
            <Introduction name="Srv" />
            <MyHobby coding="coding" />

            <Fahrenheit celsius={100} />

            <RandomNumber limit={100} />

            <BatteryStatus isLow={currentPercentage < minimum} />

            <SpeedoMeter speedCheck={currentSpeed > maximumSpeed} currentSpeed={currentSpeed} maximumSpeed={maximumSpeed} />

            {/* boolean value  */}

            <ToggleButton isEnabled />

            {/* passing oobject as props  */}

            <UserProfile user={{ name: "john doe", email: "johndoe@gmail.com" }} />

            {/* children props */}
            <Box>
                <h1>Hi,this is</h1>
                <h1>Children prop</h1>
            </Box>

            {/* spread props  */}

            {/* <User {...admin} /> */}

            {/* <User {...{...admin,minimum}} /> */}

            {/* <User {...{...admin1,minimum,maximumSpeed}} email={"jjck@vsksnk"}  /> */}
            <User {...{ minimum, currentPercentage, maximumSpeed }} />

            {/* rest props  */}

            {/* default values and renaiming  */}


            {/* const Settings = ({ theme="light", language="English", isNotificationEnabled  }) => (
  
        ); */}

            <Settings isNotificationEnabled theme="dark" />;

            {/* Settings component receives the prop values:
    isNotificationEnabled: true
    language: "English"
    theme: "dark" */}

            <Settings /> // language is defaulted to "English"
            <Settings language={undefined} /> // language is defaulted to "English"
            <Settings language="Spanish" /> // language is Spanish
            <Settings language={null} /> // language is null
            <Settings language="" /> // language is empty string
            <Settings language /> // language is true

            {/* renaming the props  */}

            {/* const Settings = ({ theme: appearance }) => (
            <p>{appearance}</p>
            // component logic
            );

            <Settings theme="light" />; */}

            {/* combing defuaulting and renaming  */}
            {/* const Settings = ({ theme: appearance = "light" }) => (
            <p>{appearance}</p>
            // component logic
            ); */}


        </>
    )
}

export default Props;