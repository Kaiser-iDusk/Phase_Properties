export default function BenchmarkCard(){

  return(

    <div style={{marginTop:"60px"}}>

      <h2 className="center">Benchmark Validation</h2>

      <div className="glass center">

        <img
          src="/benchmark.png"
          style={{width:"80%", borderRadius:"12px"}}
        />

        <p>
        Model predictions compared against SNG-2 published
        thermodynamic data.
        </p>

      </div>

    </div>
  )
}