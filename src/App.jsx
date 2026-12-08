import React, {useEffect, useState} from 'react';
import {ScreenStack} from "./Stack.js";
import './styles.css'
import MenuBar from "./Menubar.jsx";
import LoginSummary from "./Objects/LoginSummary.jsx";
import Container from '@mui/material/Container';
import {UserContext as UserContext1} from "./UserContext.jsx";

function App() {

    const [currentUser, setCurrentUser] = useState( new LoginSummary( "none", "none", "none"));
    const [currentTransition, setCurrentTransition] = useState(ScreenStack.stackTop());

    // Set up the callback when a component mounts
    useEffect(() => {
        if (typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function') {
            window.history.replaceState({ stackIndex: 0 }, 'Initial');
        }

        ScreenStack.setOnStackChange(() => {
            setCurrentTransition(ScreenStack.stackTop());
        });
        setCurrentTransition(ScreenStack.stackTop());

        const handlePopState = (event) => {
            ScreenStack.isHandlingPopState = true;
            ScreenStack.handlePopState(event.state);
            ScreenStack.isHandlingPopState = false;
        };

        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('popstate', handlePopState);
        }

        return () => {
            ScreenStack.setOnStackChange(null);
            if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
                window.removeEventListener('popstate', handlePopState);
            }
        };
    }, []);


    const CurrentScreen = currentTransition.nextScreen;

    return (
        <UserContext1 value={{ currentUser, setCurrentUser }}>
        <Container maxWidth={false}>
            <div>
                <MenuBar currentUser={currentUser}/>
            </div>
                <CurrentScreen/>
        </Container>
        </UserContext1>
    );
}

export default App;
