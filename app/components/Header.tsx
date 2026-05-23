import Link from 'next/link';

export default function Header(){
    return(
        <header>
        <div id="logo"><h1>Divyansh</h1></div>
        <nav>
            <ul>
                <li><Link href="#home"><span>Home</span></Link></li>
                <li><Link href="#skills">Skills</Link></li>
                <li><Link href="#education">Education</Link></li>
                <li><Link href="#projects">Projects</Link></li>
            </ul>
        </nav>
        <div id="btn1"><button>Contact Me</button></div>
    </header>
    )
}
